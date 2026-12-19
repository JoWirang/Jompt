---
title: Quillon Atelier
sourceUrl: https://studiors.be/
siteType: Agency & Studio
author: agot
tags: web design, portfolio, motion, dark editorial, horizontal scroll
---

# Quillon Atelier

## Role

You are a senior front-end engineer and interaction designer building a single, polished marketing site for Quillon Atelier, a one-person independent web studio. Typography, spacing, pinned horizontal sequences, custom cursor, grain, preloader, page transitions, cookie dialog, and three-step form must all behave as specified. Use semantic HTML, modern CSS, and vanilla JavaScript with GSAP plus ScrollTrigger for scroll choreography; a free alternative is the Web Animations API with IntersectionObserver and a hand-written scroll-progress mapper, and Lenis may be added for smooth scrolling with a native-scroll fallback.

## Goal

Recreate the structure, layout rhythm, and motion behaviour of a dark editorial studio homepage with project, case-study, services, studio, laboratory, and legal pages. All names and copy here are fictional. Within one viewport the visitor sees that one named person designs and builds custom websites, then five projects, a four-step method, five services, a concept laboratory, and a three-step enquiry form. There is no shop, cart, checkout, booking system, or price list; the only money figure anywhere is a services FAQ range of 5,000 to 15,000 euros for a showcase site, written in words exactly like that.

## Rules

1. One person is the whole studio. Never invent a team page, staff grid, office photograph, or department.
2. Every image, video preview, portrait, and three-dimensional shape is a labelled placeholder box with a fixed aspect ratio and a short caption such as "Placeholder: dark sculptural form, 1200 by 900". Never hotlink media and never draw a real person's face.
3. The only contact routes are one email link, hello@quillonatelier.example, written as a mailto link, and the three-step form. Show no telephone number, no street address, and no postcode. Location is stated only as "the Larkspur Valley" in the footer and "Fenmarsh" on the legal page.
4. Keep exactly one h1 on the homepage. Its accessible text is "Quillon Atelier, a web design and development studio in the Larkspur Valley STUDIO Inventive", where the opening phrase sits in a visually hidden span and only "STUDIO" over italic serif "Inventive" is displayed large.
5. Motion values in the motion table are contractual. Do not replace a measured 450ms cubic-bezier(0.16, 1, 0.3, 1) with a generic fade.
6. Under prefers-reduced-motion, remove the grain, pulse, float, marquee travel, pinned horizontal travel, custom cursor, and preloader, and show every reveal element at opacity 1.
7. The cookie dialog appears once on first load at the bottom right, offers Refuse, Accept, and Settings controls, and after refusal leaves a small persistent pill reading "REFUSED" with a close glyph. A footer "Manage cookies" button reopens the same dialog.
8. Internal navigation is covered by a full-screen near-black veil carrying a large outlined letter Q and a two-digit number before the next page is revealed.
10. All links to outside profiles use example addresses such as https://profiles.example/quillonatelier and open in a new tab with rel="noopener".

# Replica Specification

## §1 Palette and type

Colour tokens, used exactly: page background #0e0e0d; deepest background #090908; raised panel #131311; card panel #151513; alternate card panel #0b0b0a; primary ink #ece9e2; dim ink #8d8a83; faint ink #3a3936; muted mid ink #5f5c56; soft ink #aaa69e; electric blue accent #2296fe; deep blue #1464be; terracotta accent #e2725b; pure white #ffffff reserved for tiny highlights. Hairlines are #ece9e2 at 14 percent, 24 percent, and 40 percent opacity. The blue appears sparingly: focus rings, the availability dot may pulse between #2296fe and transparent, selected form chips, and one or two index numerals. Terracotta appears once or twice as a warm counterpoint, never as a button fill.

Type: display grotesk "Cabinet Grotesk", fallback "General Sans", system-ui, sans-serif, weight 700 to 800, tight letter-spacing of -0.02em for the giant headline. Serif display "Zodiak", fallback Georgia, serif, italic, weight 400, used for the second headline line, section words such as "Inventive", and large pull quotes. Body "General Sans", fallback system-ui, sans-serif, 16px to 18px, line-height 1.55. Mono labels use ui-monospace, SFMono-Regular, Menlo, monospace, 11px to 12px, uppercase, letter-spacing 0.12em. Headline scale on a 1920px viewport: "STUDIO" about 168px, "Inventive" about 150px italic, section headings 64px to 96px, project titles 40px to 56px, body 17px, labels 12px. Page gutters are 48px at desktop, 32px at tablet, 20px at mobile. Content max width is 1760px. Corner radius is mostly 0px to 4px on cards, 999px on pills and chips. Borders are 1px hairlines, never drop shadows, except the cookie dialog which uses a soft 0 24px 64px rgba(0,0,0,0.45) shadow.

Fixed film grain above the background, pointer-events none, opacity about 0.06, discrete steps. Custom cursor on fine pointers only: 6px dot plus 36px ring, mix-blend-difference, pill badge variant carrying text such as "OPEN" with an arrow.

## §2 Persistent header and honours badge

Fixed header, height 72px, transparent over the hero, with a hairline bottom border appearing after 24px of scroll. Left: wordmark "quillonatelier" in grotesk 20px with a small Q mark; its accessible label is "Quillon Atelier, back to top". Centre-right navigation in mono uppercase 12px: "PROJECTS", "SERVICES", "STUDIO". Right: a pill call to action "START A PROJECT" with 1px ink border, 14px by 22px padding, radius 999px. On hover the pill fills with #ece9e2 and text turns #0e0e0d over 400ms. Nav links carry a 1px underline that scales from 0 to 1 on the x axis, transform-origin left, 450ms cubic-bezier(0.16, 1, 0.3, 1). The logo mark rotates or shifts 4px on hover over 500ms with the same easing. A burger button appears at widths of 900px and below; its two spans are 24px wide, 2px tall, 7px apart, and morph into an X over 400ms.

A fixed honours badge hugs the right edge at vertical centre, rotated label "W. Honours" on a dark tab 44px wide and 150px tall. It enters after a 1400ms delay, travelling 24px from the right and fading in over 600ms, fill mode both. Hover slides it 6px further into view over 400ms. It is a link with an accessible label naming the honour and the date 21 September 2026, pointing to an example address.

## §3 Preloader and page transition

First load only: full-screen #090908 preloader, wordmark left-aligned, percentage counter to 100, seen passing 16 then reaching 100, tabular numerals at 96px. Counter duration is not recorded; tie it to readiness, minimum 900ms, maximum 2400ms, then lift with opacity over 450ms. Do not block ordinary reloads with a replayed counter. Reduced motion: preloader display none. Internal navigation triggers a transition veil: fixed #090908 layer, large outlined Q at about 40vw and a two-digit number, then the new page is revealed as veil opacity animates to 0 over 450ms. Move focus to the new h1 or main landmark after navigation.

## §4 Hero

Full viewport height, minimum 760px at desktop. Top-left below the header, a pill with a pulsing 8px dot and mono text "ONE SLOT AVAILABLE THIS QUARTER". The dot pulses on a 2400ms ease-in-out infinite cycle, scaling between 1 and 1.6 while its halo fades. Below, a small line "a web design and development studio" at 15px dim ink. Then the h1: "STUDIO" in grotesk uppercase, then "Inventive" in italic serif, overlapping slightly with negative top margin of about -0.12em. A paragraph at max width 520px reads, in fictional copy: "Quillon Atelier is the independent practice of designer-developer Mara Fenlow. Interfaces are drawn by hand and sites are built to measure, down to the last interaction." Under the paragraph, a vertical index of three text links with numerals: "01 Brindal Press", "02 Sorin Talmar", "03 Northlight Films", each row separated by a hairline, padding-left growing from 0px to 12px and colour shifting to #2296fe on hover over 400ms.

Right side: a dark sculptural three-dimensional form placeholder, about 640px by 640px, slowly drifting and rotating a few degrees; its exact geometry is not recorded, so use a labelled placeholder box with a subtle radial highlight and a slow 12s alternate translate of 10px, disabled under reduced motion. At the hero bottom, a marquee repeats the wordmark "quillonatelier" separated by asterisks, travelling left continuously; measured transform removal under reduced motion is required, while the marquee duration itself is not recorded, so use 28s linear infinite for one full track width and duplicate the track for a seamless loop. A scroll cue sits bottom-left in mono 11px.

## §5 Studio introduction

Label "(The studio)", numeral "01". Left statement at 40px to 56px: "Independent, from the first conversation to launch day", with "Independent" in italic serif. Right: large numeral "3" and "connected skills: interface design, motion, code". Two paragraphs, max width 640px: every project deserves more than an assembly of blocks, so interfaces are designed to measure and developed by hand to serve the idea, not a template; one point of contact from first sketch to launch, so the client knows who draws, codes, and answers. Lines rise 24px and fade in on entry, JS durations 700ms to 1050ms, power3.out, stagger 55ms to 120ms, settled within 1400ms; exact per-line mapping is not recorded.

## §6 Selected projects horizontal strip

Region heading "SEE, before reading." with numeral "02", label "PROJECTS IN PICTURES", supporting line "Five projects, five worlds built down to their interactions", and a count "5 selected projects". The five cards travel horizontally while the section is pinned: vertical scroll progress drives the rail from x 0 to x -(rail width minus viewport width), scrubbed with a smoothing factor equivalent to scrub 0.6, ease none, so card motion is locked to scroll position. Each card is about 62vw wide, maximum 980px, with a 16 by 10 animated-preview placeholder, index numeral, title, discipline, year, and "VIEW PROJECT" affordance. The five fictional cards are: "01 BRINDAL PRESS — Editorial redesign, 2026"; "02 SORIN TALMAR — Branding and web, 2026"; "03 NORTHLIGHT FILMS — UX, interface and search visibility, 2025"; "04 HELIA MARSH — Creator platform, 2026"; "05 ORIEL VANCE — UX and conversion, 2026". Card media scales from 1 to 1.04 over 800ms cubic-bezier(0.16, 1, 0.3, 1) on hover while a filter transition runs 500ms; the "VIEW PROJECT" chip fades in and rises 8px, opacity 350ms and transform 450ms. A gentle float animation runs on an inner wrapper at 6600ms ease-in-out infinite, translating about 8px, with one card offset by a negative delay of -5800ms so cards are out of phase. Below the rail: "FEATURED SELECTION, 05 PROJECTS" and link "ALL PROJECTS (07)", colour and border colour 350ms. No carousel buttons; scroll only. Under reduced motion or a motion-off class, the rail becomes a static responsive grid using repeat(auto-fit, minmax(min(18rem, 100%), 1fr)), overflow visible, card transforms none, opacity 1.

## §7 Method pinned sequence

Heading "The METHOD", numeral "03", label "APPROACH", intro about a direction held from first exchange to last detail, plus "Four movements." and "No shortcuts." Four large step rows: "01 LISTEN", "02 DRAW", "03 BUILD", "04 SHIP". Four articles advance as scroll continues through the pinned section: "01 IMMERSION — LISTEN", understanding the business, clients, and competitors before any image exists, tagged "BRIEF, WORKSHOPS, AUDIT"; "02 DIRECTION — DRAW", colour, typography, rhythm, and components, tagged "INTERFACE, VISUAL DIRECTION, PROTOTYPES"; "03 PRODUCTION — BUILD", custom front-end with motion where it serves the experience, from GSAP details to WebGL scenes, tagged "FRONT-END, GSAP, WEBGL"; "04 LAUNCH — SHIP", live with editable content, then follow-up to measure and grow, tagged "LAUNCH, CONTENT, FOLLOW-UP". Changes are scroll-scrubbed, smoothing scrub 0.35, ease none; the active numeral turns #2296fe, inactive steps sit at 35 percent opacity. Exact per-article distances are not recorded; each article rises 40px and fades across its quarter of a pinned length of about 320vh.

## §8 Services list

Heading "SERVICES" as a link-styled word at 72px, then five full-width rows separated by hairlines, each row a link to the services page: "Visual direction — Web identity, colours, typography, logo"; "Interface and experience design — Interface mockups, user journeys, prototypes"; "Custom websites — Showcase sites, portfolios, landing pages"; "Web development — Front-end, back-end, performance, editable content"; "Motion design and WebGL — GSAP, animation, three-dimensional experiences". On hover or focus, the service name shifts 16px right and changes colour over transform 550ms and colour 400ms, while the meta description fades and rises with opacity 450ms and transform 450ms, all cubic-bezier(0.16, 1, 0.3, 1). Rows are 96px to 120px tall at desktop with the name at 36px to 48px.

## §9 In short, and the laboratory

"In short" section, label "(In short)", one paragraph at 32px to 44px: Quillon Atelier is the web design and development practice of Mara Fenlow, based in the Larkspur Valley, designing custom sites across visual direction, interface, motion, and front-end, with no subcontracting and no prefabricated templates; key phrases in italic serif. Laboratory section: heading "YOUR SITE, before deciding.", label "(The laboratory)", copy explaining concepts are drawn for one specific company before any commitment. A tag nudges 4px on hover over 280ms. Call to action "ENTER THE LABORATORY": pill background and colour transition 400ms, arrow translates 6px right over 400ms.

## §10 Contact and three-step form

Heading area repeats the availability line "ONE SLOT AVAILABLE THIS QUARTER" with the pulsing dot, a line "A project in mind?", and a very large email link, hello@quillonatelier.example, at 56px to 88px, underlined with a hairline; colour and border colour transition over 400ms on hover. Supporting text: "Three questions, two minutes. A reply within two working days, with a first reading of the project." The form is a three-step flow. Step indicator reads "01 / 03" with a progress bar whose width transitions over 600ms cubic-bezier(0.16, 1, 0.3, 1); this width transition was also captured rendered at 600ms. Step one heading "Who are you?" with required fields "FIRST AND LAST NAME", placeholder "Camille Fern", and "EMAIL", placeholder "camille@fern.example", plus a "CONTINUE" submit button. Submitting with empty required fields triggers native browser validation and the form stays on step one; do not replace this with a custom error summary. Choice chips in later steps transition background, colour, border colour, and transform over 300ms, selected chips filling with #ece9e2 or #2296fe. Field borders transition border colour over 350ms on focus, focus ring 2px #2296fe offset 2px. The submit button transitions background and colour over 400ms, and hovering it shows the custom cursor badge reading "CONTINUE" with a right arrow. A back link transitions colour and text-decoration colour over 300ms. A consent note link transitions colour over 300ms. Steps two and three and a successful submission were not observed, so design them plainly: step two asks project type with chips, step three asks budget band and message, and the final state thanks the sender and repeats the two-working-day reply promise. Never actually send data anywhere; intercept submit and show the thanks state.

## §11 Footer

Footer top line: "Independent web studio." and "Interface design, motion and custom front-end." Three columns: "MENU" with Projects, Services, Studio, Laboratory, Contact, where Contact points to the homepage contact anchor; "NETWORKS" with two example profile links labelled "Photo network" and "Professional network", hovering the first shows the cursor badge "OPEN" with an arrow; "CONTACT" with the email address hello@quillonatelier.example and the line "Larkspur Valley". Footer links transition colour over 300ms. Legal row: "Legal information" with links "Legal notice" and "Privacy policy" and a "Manage cookies" button; legal links and the cookie button transition colour over 300ms. Bottom row: "Copyright 2026 Quillon Atelier" and "All rights reserved", plus the honours link naming the 21 September 2026 honour. The laboratory footer variant reads "Copyright 2026 Quillon Atelier, Fenmarsh".

## §12 Projects page

H1 "Custom sites (07)", count in a smaller raised span. Intro: each project designed for one specific company, clear, coherent, alive, drawn then developed to measure. Filter pills: "ALL (07)" active, "DESIGN AND WEB DEVELOPMENT (05)", "BRANDING AND WEB (01)", "MOTION (03)", "UX AND SEARCH (02)". Seven cards: the five homepage projects plus "06 VALLEY OF SKY — E-commerce, 2026" and "07 FERN HALL — Redesign and search, 2026". Clicking MOTION leaves three projects, sets aria-pressed true, and does not change the "(07)" h1 count. Filter animation timing is not recorded; use opacity and translate over 350ms to 450ms. Footer note: identity and code entirely by the studio, animated previews by fictional collaborator "Fernlow Motion". Card hover matches the homepage: media scale 800ms, filter 500ms, open chip 350ms and 450ms.

## §13 Case study page

One representative case study, for Northlight Films. H1 is exactly "Northlight Films". Opening line: a video platform site drawn so the vertical format is clear, alive, and easy to explore. Meta table: "YEAR, 2025"; "ROLE, Design, motion, integration"; "FOR, Northlight Films"; "SECTOR, Media"; "DELIVERABLES, Interface, motion, design system, front-end". Sections: "Design system — a coherent interface system, designed to evolve with the platform" with 16 by 10 placeholder boards; "A clear and lively platform — find the short formats and the series" with three 9 by 16 phone placeholders. Note "Surveyed in August 2026" and the honour dated 21 September 2026. Footer link "NEXT PROJECT — Helia Marsh". Other project pages were not observed; reuse this template.

## §14 Services page

H1 "Studio services". Hero: "For companies that want a clear, careful site built to last." Six numbered services with description, deliverables, and "LEARN MORE" link: "01 Web design — Sites drawn for your company, not for a template"; "02 Interface and experience design — Clear interfaces that serve the journey, not the effect"; "03 Development — Fast, stable sites that are easy to edit"; "04 Motion and WebGL — Movement that serves the experience, never the reverse"; "05 Redesign and performance — A site ageing badly can become an asset again"; "06 Content and search — A useful site, readable by visitors and engines". FAQ "What I am often asked", six answers visible with no accordion: budget 5,000 to 15,000 euros for a showcase site, estimated case by case, started only after an approved quote; timeline four to eight weeks; logo and content not needed first; the studio handles launch, domain, and hosting, maintenance after launch; search basics included, deeper optimisation available; the client works with one person, Mara Fenlow. FAQ numerals transition colour over 220ms on row hover.

## §15 Studio page

H1 accessible text "Quillon Atelier, the studio of Mara Fenlow Independent studio", visible tail "Independent studio". First-person opening: "My name is Mara Fenlow. I draw and develop the studio sites, from the first sketch to launch." The studio moves forward without an agency, subcontracting, or prefabricated templates; interface, code, and motion are designed in one movement. Portrait placeholder 4 by 5. Statistics: "2026, year founded"; "100 percent, made to measure"; "1, point of contact"; "1, independent studio". Values: "WORK CLEANLY", "Listen before drawing", "Build to last". Profile: "Mara Fenlow — Founder — Independent studio". FAQ: the studio began in 2026 in the Larkspur Valley; work runs in four movements, listen, draw, build, ship.

## §16 Laboratory page

H1 "LABORATORY of conception", grotesk plus italic serif. A live timestamp line in the pattern "Surveyed on Thursday 10 December 2026 at 03:51" updates to the visitor clock. Copy: concepts drawn for one specific company before any commitment. Navigation: "Protocol", "Blank trial", "Contact", and a link back to the main site. Mono annotation such as "times 1.35, 59.3 / 58.2". Word stack: "the trade / its images / its clients / before any commitment / by invitation". Protocol: "OBSERVE — The trade, its images, its clients"; "DRAW — A direction of its own, in its own language"; "SHARE — A direct link, with no commitment". Blank trial heading "Your name, under the magnifier", field "Company name", "Plate no 1000", figure placeholders "Fig. Linework", "Fig. Embossing", "Fig. The initial", "Fig. Curves", live counts in the pattern "Letters 5, Vowels 2, Words 1", a "Fig. Two voices" placeholder, and the line "A trial knows only the name. A concept starts from everything else." The trial was not operated, so implement only the counting. Strip: "5 concepts in circulation", each "Sealed". Footer: "Non-contractual concepts, shared by invitation", "Copyright 2026 Quillon Atelier, Fenmarsh", and a "Copy the address" button copying hello@quillonatelier.example to the clipboard.

## §17 Legal pages

Legal notice, H1 "Legal notice", updated 18 October 2026: trade name Quillon Atelier; publisher Mara Fenlow; activity, design and development of custom websites; address only as "Fenmarsh"; contact hello@quillonatelier.example; publication manager Mara Fenlow; hosting by fictional "Northbeam Hosting, 400 Example Avenue"; the studio name is a registered fictional mark, filings 1560386 and 1560387; form data used only to answer the request, kept at most three years. Privacy, H1 "Privacy policy", updated 18 October 2026: the site sells no product or service online; no navigation analytics; no tracking cookies; if advertising cookies are accepted, an advertising tag may load and a conversion cookie may be kept at most 90 days; form name and email kept at most three years after last contact; access, correction, and deletion by email to hello@quillonatelier.example, the studio inbox.

## §18 Cookie dialog

Fixed bottom-right card, width about 380px, background #131311, 1px hairline border, radius 12px, padding 24px. Copy explains the site uses cookies to measure audience and, if accepted, advertising conversion, and that without consent no cookies are placed. Buttons: "REFUSE", "ACCEPT", and "SETTINGS" with a plus glyph. Entrance: opacity over 280ms and transform translateY from 16px to 0 over 600ms, both cubic-bezier(0.16, 1, 0.3, 1); these two transitions were captured rendered at exactly 280ms and 600ms. Buttons transition background, colour, and border colour over 400ms. The settings link transitions colour and text-decoration colour over 300ms; its panel was not opened, so implement a simple two-toggle panel for audience measurement and advertising. Refusing closes the dialog and leaves a persistent pill "REFUSED" with a close glyph at the bottom right. The footer "Manage cookies" button reopens the dialog.

## §8A Motion Table

Source labels: CDP rendered means captured in a real browser run; CSS measured means read from the served stylesheets; JS literal means a timing value found in the served scripts; live means observed in use. Trust order is CDP rendered, then CSS measured, then JS literal, then live impression. Rows marked not recorded have no measured timing and must not be invented as measured facts.

| Movement | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Source |
|---|---|---|---|---|---|---|---|
| Film grain | Page load, continuous | Grain overlay background position | Frame 0 to frame 3 offsets | 900ms, delay 0ms, infinite | steps(4, end) | Fixed, ignores scroll | CDP rendered and CSS measured |
| Availability dot pulse | Page load, continuous | Dot scale and halo opacity | Scale 1 to 1.6, halo opacity 0.5 to 0 | 2400ms, delay 0ms, infinite | ease-in-out in CSS; rendered event reported linear | In flow | CDP rendered and CSS measured |
| Honours badge entrance | Page load | Badge transform and opacity | TranslateX 24px and opacity 0 to 0px and 1 | 600ms, delay 1400ms, fill both | cubic-bezier(0.16, 1, 0.3, 1) | Fixed right edge | CDP rendered and CSS measured |
| Cookie dialog entrance | First load | Dialog transform and opacity | TranslateY 16px and opacity 0 to 0px and 1 | Transform 600ms, opacity 280ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | Fixed bottom right | CDP rendered and CSS measured |
| Form progress bar | Step change | Bar width | Step fraction to next fraction | 600ms, delay 0ms | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CDP rendered and CSS measured |
| Nav underline | Hover and focus | Link underline scaleX | 0 to 1, origin left | 450ms | cubic-bezier(0.16, 1, 0.3, 1) | Header fixed | CSS measured |
| Header call to action | Hover and focus | Background and colour | Transparent and #ece9e2 to #ece9e2 and #0e0e0d | 400ms each | cubic-bezier(0.16, 1, 0.3, 1) | Header fixed | CSS measured |
| Logo mark | Hover | Transform | 0px to 4px shift | 500ms | cubic-bezier(0.16, 1, 0.3, 1) | Header fixed | CSS measured |
| Burger spans | Menu toggle | Span transform | Parallel lines to X | 400ms | cubic-bezier(0.16, 1, 0.3, 1) | Header fixed | CSS measured |
| Mobile nav overlay | Menu toggle | Opacity and visibility | Opacity 0 to 1, visibility flips after staging | Opacity 450ms, visibility 0ms with 450ms delay | cubic-bezier(0.16, 1, 0.3, 1), linear for visibility | Fixed overlay | CSS measured |
| Mobile nav links and footer | Menu open | Transform and opacity | TranslateY 24px and opacity 0 to 0px and 1 | 600ms, stagger not recorded | cubic-bezier(0.16, 1, 0.3, 1) | Fixed overlay | CSS measured |
| Hero index links | Hover and focus | Padding-left and colour | 0px to 12px, ink to #2296fe | 400ms each | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Project card media | Hover and focus | Image transform and filter | Scale 1 to 1.04, filter settles | Transform 800ms, filter 500ms | cubic-bezier(0.16, 1, 0.3, 1) | Inside pinned horizontal rail | CSS measured |
| Project card open chip | Hover and focus | Opacity and transform | Opacity 0 and translateY 8px to opacity 1 and 0px | Opacity 350ms, transform 450ms | cubic-bezier(0.16, 1, 0.3, 1) | Inside pinned rail | CSS measured |
| Project card float | Continuous | Inner wrapper transform | TranslateY 0px to -8px and back | 6600ms infinite, one card delay -5800ms | ease-in-out | Inside pinned rail | CSS measured |
| All-projects link | Hover and focus | Colour and border colour | Dim to ink | 350ms each | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Services name | Hover and focus | Colour and transform | TranslateX 0px to 16px | Colour 400ms, transform 550ms | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Services meta | Hover and focus | Opacity and transform | Opacity 0.55 and translateY 6px to opacity 1 and 0px | 450ms each | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Laboratory enter button and arrow | Hover and focus | Background, colour, arrow transform | Arrow translateX 0px to 6px | 400ms each | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Contact email link | Hover and focus | Colour and border colour | Ink to #2296fe | 400ms each | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Form choice chips | Hover and select | Background, colour, border colour, transform | Outline chip to filled chip, scale 1 to 1.02 | 300ms each | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Form fields | Focus | Border colour | Hairline to #2296fe | 350ms | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Form submit and back link | Hover and focus | Background, colour, text-decoration colour | Submit fills ink; back link brightens | Submit 400ms, back 300ms | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Footer and legal links | Hover and focus | Colour | Dim ink #8d8a83 to ink #ece9e2 | 300ms | cubic-bezier(0.16, 1, 0.3, 1) | In flow | CSS measured |
| Cursor dot | Pointer move | Transform and background colour | Follows pointer with lag | 200ms each | cubic-bezier(0.16, 1, 0.3, 1) | Fixed, follows pointer | CSS measured |
| Cursor ring | Pointer move and hover state | Transform, background colour, border colour | 36px ring grows on interactive targets | 280ms each | cubic-bezier(0.16, 1, 0.3, 1) | Fixed | CSS measured |
| Cursor badge pill | Hover on labelled targets | Transform, background colour, colour, border colour | Scale 0.8 and opacity 0 to scale 1 and opacity 1, text OPEN or CONTINUE | Transform 280ms, colours 200ms | cubic-bezier(0.16, 1, 0.3, 1) | Fixed, follows pointer | CSS measured and live |
| Cursor badge icon | Badge show | Transform | Rotate or shift into place | 250ms | cubic-bezier(0.16, 1, 0.3, 1) | Fixed | CSS measured |
| Arrival veil lift | Internal navigation | Veil pseudo-element opacity | Opacity 1 to 0 | 450ms | Not stated in the declaration | Fixed full screen | CSS measured and live |
| Cookie buttons and settings link | Hover and focus | Background, colour, border colour, text-decoration colour | Outline to filled | Buttons 400ms, settings link 300ms | cubic-bezier(0.16, 1, 0.3, 1) | Fixed dialog | CSS measured |
| Scroll reveal lines | Section enters viewport | Line transform and opacity | TranslateY 24px and opacity 0 to 0px and 1 | 700ms to 1050ms, stagger 55ms to 120ms | power3.out | Scroll triggered once | JS literal |
| Pinned projects rail | Vertical scroll | Rail transform x | 0 to -(rail width minus viewport) | Scroll-scrubbed, smoothing scrub 0.6 | none | Pinned section | JS literal and live |
| Pinned method articles | Vertical scroll | Article opacity and transform | Rise 40px and fade per quarter | Scroll-scrubbed, smoothing scrub 0.35 | none | Pinned section | JS literal and live |
| General GSAP tweens | Various | Transform and opacity | Various | Durations 180ms to 2200ms as listed in script literals; staggers 20ms, 50ms, 60ms, 80ms, 120ms | power3.out most often; also power2.inOut, power4.out, back.out(1.5), elastic.out(1, 0.45) | Mixed | JS literal |
| Cursor spring follow | Pointer move | Cursor position | Lagging follow toward pointer | Spring stiffness 0.22, damping 0.1 in script units | Spring | Fixed | JS literal |
| Preloader percentage | First load | Counter text and veil opacity | 0 to 100, seen at 16 then 100 | Not recorded | Not recorded | Fixed full screen | Live |
| Hero marquee | Continuous | Track transform x | 0 to -50 percent of doubled track | Not recorded; implement 28000ms linear infinite | Linear by construction | In flow at hero bottom | Live |
| Hero sculptural form drift | Continuous | Placeholder transform | Slow drift of a few degrees and about 10px | Not recorded | Not recorded | In flow | Live |
| Projects filter change | Filter click | Card visibility | Seven cards to three for the motion filter | Not recorded | Not recorded | In flow | Live |
| Preview and maintenance overlays | None on the live homepage | Spinner rotation and status pulse | Rotate 0deg to 360deg; pulse opacity | Spinner 800ms linear infinite; status 2000ms ease-in-out infinite | Linear and ease-in-out | Not present | CSS measured, not observed; do not build |
| Editing affordances | None on the live site | Outline colour and opacity | Not applicable | 150ms ease-out and 200ms | ease-out | Not present | CSS measured, not observed; do not build |

Library guidance: GSAP with ScrollTrigger is the likely original library, supported by power3.out, scrub, and stagger literals. Free alternative: GSAP under its standard licence, or hand-written requestAnimationFrame plus IntersectionObserver with cubic-bezier(0.16, 1, 0.3, 1). The hero form may be WebGL; the labelled placeholder with slow CSS drift is the required substitute. Reduced motion for every row: durations collapse to 0ms or 1ms, infinite animations stop, pinned sections stack, the rail becomes the static grid, grain and preloader disappear, native cursor returns, reveals render at opacity 1 with no transform.

## Responsive

Breakpoints: 1100px, 900px, 860px, 768px, 560px, 400px, plus short-viewport rules at heights 650px, 560px, and 520px landscape. At 900px and below navigation collapses to the burger and mobile overlay. A rendered mobile pass at 390px by 844px measured h1 font size 32px, no horizontal overflow, scroll width 390px, page height about 10978px. At 560px and below gutters are 20px, service rows stack, project cards take about 86vw, the contact email wraps at about 34px, form fields go full width, and the honours badge shrinks to a 36px tab. At 400px the availability pill wraps to two lines. Touch devices get no custom cursor and no hover-only affordances; every hover state needs a focus equivalent.

## What does not exist

No shop, cart, checkout, product price, booking, telephone, street address, postcode, team grid, testimonial carousel, blog, newsletter, search, language switcher, theme toggle, chat widget, carousel buttons, accordion FAQ, separate contact page, second homepage h1, or sound-on video. No editing, maintenance, or preview overlays in the shipped build.

## Build

Static multi-page site: home, projects, one case-study template, services, studio, laboratory, legal notice, privacy. Shared components: header, honours badge, grain, cursor, preloader, transition veil, cookie dialog. GSAP plus ScrollTrigger, with a reduced-motion check before any pin; pinning only above 900px width. Split reveal text into line spans keeping accessible text intact. The form validates natively on step one, advances in place, updates the progress bar, and never transmits data. Filters toggle visibility and aria-pressed without changing the h1 count. The laboratory counter computes letters, vowels, and words on input. Placeholder media are divs with role img, aria-label, hairline border, diagonal hatch, and caption.

## Verify

Check one homepage h1 with hidden opening phrase and two visible lines; palette hexes exact; pinned rail and method travel on scroll and become static under reduced motion; cursor badge text changes on the footer network link and the continue button; cookie refusal leaves the pill and the footer reopens the dialog; empty form submit keeps step one; motion filter leaves three cards and the h1 still reads 07; 390px width has no horizontal overflow; focus rings are #2296fe; no telephone, street address, shop, or price appears except the FAQ range written as 5,000 to 15,000 euros.
