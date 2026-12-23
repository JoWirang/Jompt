---
title: Northcover — Insurance Design Studio
sourceUrl: https://www.99grit.com/
siteType: Agency & Studio
author: tole
tags: insurance, dark, scrollytelling, dashboard, agency
---

# Northcover — Insurance Design Studio

## Role

You are a senior front-end designer-developer building a single, very long, dark scrollytelling marketing page for a fictional specialist design studio. You care about scroll choreography, oversized typography, phone-shaped product mockups, live-feeling dashboard panels, and precise measured motion. You build with semantic HTML, modern CSS custom properties, and vanilla JavaScript scroll-progress drivers; no heavy framework is required. Every visual asset is a labelled placeholder box, so the page must read as a finished design system even with no real photography, logos, or video files.

## Goal

Recreate the structure, rhythm, density, and motion character of a specialist studio homepage that sells one thing: redesigning insurance sales, underwriting, and service journeys for large insurers. The visitor should feel they are travelling — first into a phone, then through an audit process, then into a command centre of dashboards, then through lines of business, cases, territories, competences, packages, a benchmark scorecard, clients, an agent-run studio story, a small senior team, own products, a closing manifesto, and finally a contact form. The page is persuasive through proof numbers, working-looking product screens, and relentless forward scroll momentum, not through generic agency claims. All brand names, people, clients, products, figures, and copy in the build are fictional; the numbers below are invented placeholders in the same spirit and scale, and must be presented as the fictional studio's own claims.

## Rules

- Fictionalise everything: the studio is "Northcover", its benchmark is the "Northcover Score", its academy is "Northcover Academy", its assistant is "Pip", and its chief-of-staff agent is "Mara". Never use any real company, client, product, or person name.
- Contact details use reserved example domains only, for example hello@northcover.example and links to northcover.example. Never use a real-looking domain.
- Media is labelled placeholder boxes only: dark rounded rectangles with a centred caption such as "Placeholder — phone film poster", "Placeholder — case video, motor journey", or "Placeholder — client logo". No external images, no stock photos, no embedded third-party video.
- Do not build a cookie or consent banner of any kind.
- Colours: use only the seven measured hex values listed in §1; everything else is described in words (soft white lines at low opacity, muted lavender-grey text, deep magenta shadows) and derived with opacity from those seven.
- Type: one geometric-humanist sans family throughout, light weight for body, medium for headings; character only, no proprietary font names in the build. Icons are simple outline glyphs drawn as inline SVG or labelled icon placeholders — never an icon-font dependency with a brand name.
- Honest limits: the reference was measured from its homepage styles and rendered captures at desktop and mobile widths; inner pages, the assistant chat behaviour, form submission, and voice features were not observed and must be built as static or clearly simulated UI, labelled as such where a visitor might expect a live service.
- Reduced motion is a first-class state: every looping or scroll-driven animation must stop or settle to its end state under a prefers-reduced-motion media query.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Near-black page ground: #050506
- Raised dark ground: #08080a
- Panel charcoal: #15151a
- Signal pink, the single accent: #ff1f7a
- Soft pink for glows and secondary highlights: #ff8fbb
- Lavender-grey for secondary text and hairlines: #cfcfd8
- Off-white primary text: #f3f3f6

Everything else is opacity work: hairline borders are off-white at roughly fourteen percent, muted paragraphs are lavender-grey at sixty to eighty percent, pink glows are the signal pink blurred at low opacity, and success or positive deltas are a mint green described in words only, used sparingly for upward arrows and "faster" badges. The page is dark from top to bottom; there is no light section. Contrast comes from scale and pink, not from background flips.

Typography is a single geometric-humanist sans, light (300) for body copy at about 18px with 1.55 line height, regular and medium for UI labels and headings. Display headlines are fluid: section titles clamp roughly from 34px to 72px, hero lines from about 44px to 96px, and one giant background word or numeral may clamp up to about 360px at very low opacity. Eyebrow labels are 11–15px, letter-spaced, often prefixed with a two-digit index and a middle dot, for example "01 · audit". Body sizes step through 13, 14, 15, 16, 17, 18, 20, and 22px; card titles sit near 24–32px; big proof numerals near 40–64px. Headlines break into short stacked lines, two to four words per line, left-aligned, with the second line sometimes in muted lavender-grey. Corner radius is generous: pills at full radius, cards at 22–28px, inner panels at 14–18px, chat bubbles at 16px with one squared corner. Spacing is airy — sections breathe with large vertical padding, and content sits in a wide container with comfortable side gutters that shrink on mobile.

## Fixed chrome — dock navigation and assistant orb

A fixed bottom-centre dock, pill-shaped, dark charcoal with a hairline border and soft shadow, holds icon-plus-label items: Start, Insurance, Cases, Team, Contact, and a menu button. The active item carries a pink glow. On scroll the dock stays; it gently pulses with a slow glow cycle (see §8A). A separate fixed corner orb — a morphing pink blob with a face-like highlight — opens the fictional assistant panel. The menu button opens a full-screen dark overlay with oversized stacked links (Insurance, Method, Beyond, Products, Team, Contact), each row with an index numeral and an arrow; the overlay fades and rises in, and closes with a clearly labelled close button. Keyboard focus must be visible on every dock item, and the overlay must trap focus while open and return it on close.

## Hero — into the phone

The first viewport is near-black with a soft pink radial glow behind a large phone-shaped frame, centred slightly right. Top-left sits the fictional wordmark "Northcover · insurance design studio" with a small shield glyph. The headline stacks three short lines: "Twelve years inside insurance." then "Working software in weeks." in muted tone, followed by one instruction line: "Scroll to go inside the phone, through the process and into our command centre." A scroll cue — a small mouse outline with a moving wheel dot, or a bouncing chevron — sits below. Inside the phone frame is a labelled placeholder for a looping product film poster, with a fake insurance app UI: greeting, cover cards, a quote button in signal pink. As the visitor scrolls, the phone scales up and the page appears to pass through its screen; headline lines fade and translate away at different rates. A floating result chip overlaps the phone edge: "Result +28% conversion to purchase on a multi-brand platform", with the numeral in pink. The hero must still read perfectly with motion disabled: headline, instruction, phone, chip, all static.

## Chapter sequence — audit, layers, work, command centre

Immediately after the hero, a pinned scroll chapter plays four beats, each with an eyebrow index, a two-line headline, one supporting sentence, and a large visual panel that transforms between beats. Beat one, "01 · audit — We look inside your purchase journey", explains an expert audit across nine areas ranked against the market, visualised as a scorecard panel with nine rows and a big score numeral. Beat two, "02 · decomposition — Layer by layer. Then back together, shorter", shows stacked translucent layers labelled Sales, Underwriting, and Service separating and recombining, with a result chip "−55% time to buy a policy online". Beat three, "03 · work — From sketch to running screen", morphs a dotted wireframe phone into a finished screen, with a scale chip "80+ insurance projects delivered". Beat four, "04 · command centre — Then we fly in to where it all runs", pulls back to a wall of small dashboard tiles, with a reach chip "11 countries". Scroll progress drives each beat; a thin progress rail with four ticks shows position. After the chapter, a contact strip interrupts: "Hey, contact us." with a pink pill button "Book 20 min with Elena" and a quiet link "Not convinced yet? Keep scrolling". This strip repeats later in the page, identical each time, acting as a refrain.

## Lines of business — every line, one way of working

A section headed "01 · lines we have designed for" and "Every line. One way of working." presents six rows or cards: Motor, Property, Travel, Health, Corporate, and Bancassurance. Each has a one-sentence fictional description — for example motor cover inside a banking app, a step-by-step property purchase on a shared multi-brand platform, a health app for prevention and consultations, one B2B platform for three markets, cover sold through bank partners. Rows expand or highlight on hover with a pink left edge and an arrow sliding in; on mobile they stack as full-width cards. Keep copy to one sentence per line; the density is in the list, not in paragraphs.

## Wireframe to agent desk — the working dashboard

Headed "02 · from sketch to running screen" and "We scan the process. You get the product.", this section's centrepiece is a large browser-like panel that, as it scrolls into view, transforms from a dotted-outline wireframe (dashed borders, grey blocks, placeholder bars) into a finished fictional agent desk. The finished desk contains: a header "Agent desk — policy #B-7310 · motor", a search field "Search customer, plate or policy", avatar initials with a "+3" overflow, a pink "Issue policy" button, a "Quote ready in 38 sec" card with a "3× faster than last quarter" delta, a "Sales this week — 112 policies" bar chart with Week/Month/Year toggle pills and a highlighted day tooltip, channel split bars (Online 71%, Agents 21%, Bank 8%), a "Journey score 84 of 100" ring with "+8 after redesign", and a "Next best action" list of three tasks with initials, urgency labels (Now, Today, Auto), and one-line descriptions. All values are fictional. The wireframe-to-finished morph is scroll-scrubbed: dashed outlines fill in, colours saturate, numbers count up. With reduced motion, show the finished desk directly.

## Proof — numbers that move, daily notes

Headed "03 · proof" and "Numbers that move.", a row of large stat blocks (projects, countries, years) sits beside two proof cards: a benchmark card claiming a top result in a ranking of online purchase journeys, and a health-app case card, each with a labelled placeholder visual and an outward arrow. Below, a "Did you know?" strip presents three short industry-note cards with a big numeral each — for example "70% renewals unchanged", "30% of case types handled by one person", "3 facts worth capturing" — each with two sentences of explanation and a small print line attributing the figures as directional. A link row offers "Read today's note" and "More from the daily notes". Cards lift slightly and gain a pink-tinted shadow on hover.

## Cases — shipped work grid

Headed "04 · cases" and "Cases that shipped.", with an "All cases" link. A masonry-feeling grid of about nine case cards, each with a labelled placeholder video or image area, a category eyebrow (Multi-brand platform, Health insurance, Bancassurance, Corporate insurance, Direct insurance, Matrix sales path), a one-line outcome title, an outward arrow, and occasionally a small numeral badge or percentage chip such as "+60%" or "+40%". Two cards are taller than the rest to break the grid. A final wide card, "Beyond insurance — Other sectors", lists manufacturing, entertainment, gaming, and rights management, followed by three smaller beyond-insurance cards and a "See all cases" pill button. Hovering a card scales its placeholder visual a few percent and slides the arrow diagonally. No real client names anywhere; categories and outcomes only.

## Territories — one studio, four territories

Headed "05 · what we do" and "One studio. Four territories.", with the instruction "Scroll to open them one by one." Four large accordion-like panels open in sequence as the visitor scrolls, each with an index "01 / 04", an icon, a territory label, and a list of links with arrows: Insurance (core) listing Motor, Property, Travel, Health, Corporate, Bancassurance; How we work (method) listing Strategy, Research, Design, Build with AI agents, and the benchmark audit; Beyond insurance (other industries) listing Banking and fintech, Manufacturing, Gaming, Entertainment, Public sector; Built by us (own products) listing a daily briefing, a bancassurance news product, an academy, a micro-learning app, and the benchmark. Only one panel is fully open at a time on desktop; on mobile they become a simple stacked accordion the visitor can tap. A tab row above (Insurance, Method, Beyond, Products) mirrors the four territories and highlights the open one in pink.

## Competences and process

A competences section, "Six competences, one team.", presents six cards with icon, title, and two-to-three sentences: Strategy and design thinking; Research and testing; UX/UI design and brand; Design systems; Project management; Training and mentorship. Below, two outcome stats sit side by side: "20% more customers" and "30% more revenue", each with one explanatory sentence. Then a process section, "Four steps. Built from project cards.", shows four numbered step cards — Business and market aspirations; Research and tests with customers; Product or service design; Tests and specification — each listing two or three small pill tags naming the project cards inside it (for example Business workshop, Market research, Recruitment, Expert audit, UX design, Responsive UX, UI design, Product testing, Dev documentation). Cards rise and fade in staggered as they enter the viewport.

## Packages — four ways to start

Headed "Packages · how to start" and "Four ways to start. Priced by scope.", four pricing-style cards stand in a row: Light research, Light design, Premium, and Custom. Each carries a small "Project" eyebrow, an icon, a short paragraph describing what it ends with, a Duration row (1–2 months, 1–2 months, 3–6 months, 4–12 months), a Target effect row (+5%, +5%, +20%, +30%), a Billing row (stage-based or monthly), and an "Ask about this package" link with an arrow. The Premium card is visually emphasised with a pink border or glow. A footnote explains target effects are ambitions based on fictional past results. No currency prices are shown; pricing is by scope after a conversation, and the copy must say so.

## Benchmark scorecard — an objective score out of 100

A dedicated section for the fictional benchmark: eyebrow "Northcover Score · UX benchmark for insurance", headline "An objective score out of 100.", and a paragraph explaining expert audits across nine areas. The nine areas are listed as chips or rows: Visual clarity, Consistency of dialogue, User habits, User confirmation, System transparency, System functionality, Flexibility and user control, Error prevention, User support. Two buttons follow: "See the Score" and "Order an audit". Below, an interactive ranking table, "Car insurance in Europe, from the customer's perspective", lists three anonymised fictional products — "A northern insurer", "A western insurer", "A southern insurer" — with nine percentage columns and a total score (for example 87, 75, 54). Selecting a row opens a detail scorecard beneath: each area with its percentage and a rating word (Very satisfactory, Satisfactory, Neutral, Unsatisfactory, Very unsatisfactory), a result row, and a short "Ranking of the issues" list of five fictional findings. A five-step rating legend with colour dots from mint green through amber to red explains the bands 90–100 down to 0–29. Bars animate to their widths when the scorecard opens. A small print line states product names are left out. The table must remain usable on mobile by horizontal scroll or by collapsing to the scorecard view.

## Clients and geography

Headed "Clients · who we have worked with" and "Trusted by insurers. And beyond.", two logo walls — "Insurance and finance" and "Other sectors" — show grids of labelled placeholder logo boxes, grey on charcoal, brightening on hover. Then a geography section, "06 · where we have worked" and "From the north to the south.", describes projects across a continent with a row of country names as pills or a dotted map placeholder, plus three stats: years inside insurance, insurance projects, people on the largest programme. Country names are generic geography and may be listed plainly; no client names appear.

## Agentic studio — run a studio with agents

A second scrollytelling chapter, headed "05 · agentic" and "Run a studio with agents.", walks through a fictional working day in five beats, each with an index, headline, and an agent card: the chief of staff routes tasks by voice, chat, or mail; a wall of screens where every dashboard is something the studio runs; routing, where people decide and agents carry volume; build agents turning a process into a prototype the same day; and a guardian that checks nothing leaves unchecked. Agent cards carry an icon, a role name (Chief of staff, Research agent, QA agent, Build agents, Guardian), and one sentence. A connecting dotted line with a moving dash animates between cards as the visitor scrolls. The repeated contact strip appears again after this chapter.

## Team — people decide, agents carry the volume

Headed "07 · team" and "People decide. Agents carry the volume.", three fictional senior people are presented as large cards with labelled portrait placeholders, name, role (Chief Executive and Creative Director; Technology and Operations Director; Chief People Officer), a two-sentence biography, and a "Profile and contact" link. Below, "The agent crew" lists six agent roles with icons — chief of staff, research, build, QA, guardian, and the site assistant — each with one sentence. The contrast is the point: three humans, six agents, same card language, agents marked with a pink dot.

## Own products and manifesto

Headed "08 · built by us" and "We also run our own.", four product rows or cards: a daily AI-in-insurance briefing, a bancassurance news product marked "coming soon", an academy of live workshops, and a micro-learning app, each with a status label and an outward arrow, linking to reserved example domains. Then a closing manifesto chapter in four beats with oversized type: "It starts with a person and a phone.", "Agents carry the routine.", "People stay in the centre.", "Experience, emotion, sound and image.", each with a one-line supporting sentence and a small audience label (For customers, For insurers). The final contact strip appears once more.

## Footer and contact form

The footer opens with the wordmark and the line "Insurance design studio. Twelve years inside insurance.", an email link hello@northcover.example, and a fictional city line. A contact form titled "Tell us what hurts." has fields for name, company, work email, and a message area labelled "What is it about?", with a pink pill submit button "Send the message" and the reassurance "We answer within one working day." The form is a front-end simulation: on submit, validate the email shape, then show an inline thank-you state; nothing is sent anywhere. Link columns follow: Built by us (daily briefing, academy, micro-learning app, benchmark), Site (Insurance, Agentic, Cases, Team), and Legal (Privacy policy, Cookies) — all pointing to reserved example domains or in-page anchors. A small print line closes the page.

## Assistant panel — simulated chat

The corner orb opens a chat panel, bottom-right on desktop and full-width sheet on mobile, headed with the assistant's fictional name and "AI assistant", a close button, and four suggested prompt chips: "What do you do for insurers?", "Show me cases", "What is the Score?", "Book a call". A greeting bubble reads "Tell me your role and I will show you the right screen." Typing indicators (three bouncing dots), message bubbles with one squared corner, a voice toggle labelled as synthetic voice, and a disclaimer that the assistant can be wrong are all present as simulated UI: choosing a chip appends the question and a canned fictional answer after a short typing pause. No real AI service is connected, and the panel must not imply otherwise beyond the fictional framing.

## §8A Motion Table

Evidence priority: rendered capture first, then measured homepage styles, then script literals, then impression. Durations below are measured from the homepage styles unless marked otherwise; anything not observed is written as not recorded rather than estimated. Scroll-scrubbed sequences have no fixed duration — their timing is the visitor's scroll — and are recorded as such.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero headline lines | Rise and fade in, staggered | 700ms, second line delayed 80ms | cubic-bezier(.2,.8,.2,1) | measured styles |
| Page load | Dock navigation | Soft pink glow pulse, looping | 2600ms loop | ease-in-out | measured styles |
| Idle | Assistant orb | Morphing blob shape plus gentle float, looping | 7000ms morph, 3600ms float | ease-in-out | measured styles |
| Idle | Scroll cue wheel dot | Drops and fades, looping | 1500ms loop | ease-in-out | measured styles |
| Idle | Live-status ping dot | Expanding ring, looping | 2200ms loop | ease-out | measured styles |
| Idle | Agent network dashes | Dotted connector line marches | 14000ms loop | linear | measured styles |
| Idle | Typing indicator dots | Three dots bounce in sequence | 1000–1100ms loop | ease-in-out | measured styles |
| Scroll | Hero phone | Scales up as page passes through screen; headline parallaxes away | scroll-scrubbed, no fixed duration | not recorded | rendered capture |
| Scroll | Four-beat chapter panels | Crossfade, translate, and layer separation per beat | scroll-scrubbed, no fixed duration | not recorded | rendered capture |
| Scroll | Wireframe to agent desk | Dashed wireframe fills into finished dashboard; bars grow | scroll-scrubbed, no fixed duration | not recorded | rendered capture |
| Scroll | Territory panels | One panel opens as next closes | 500ms height and padding | cubic-bezier(.34,1.4,.64,1) | measured styles |
| Scroll into view | Cards and section blocks | Opacity and translate rise, staggered by small delays | 450–800ms | cubic-bezier(.2,.9,.25,1.12) family | measured styles |
| Hover | Buttons and dock items | Lift by a few pixels with spring overshoot, shadow deepens | 350ms translate, 300ms shadow | cubic-bezier(.3,1.4,.5,1) | measured styles |
| Hover | Case cards | Placeholder visual scales slightly, arrow slides diagonally | 500–900ms transform | ease-out | measured styles |
| Hover | Links and rows | Background and border colour shift | 200ms | default ease | measured styles |
| Click | Menu overlay | Fades in, links rise | 300–450ms | cubic-bezier(.2,.8,.2,1) | measured styles |
| Click | Assistant panel | Pops in with slight overshoot | 340ms | cubic-bezier(.3,1.3,.5,1) | measured styles |
| Click | Scorecard row select | Detail panel opens, bars animate to width | not recorded | not recorded | impression only |
| Click | Week/Month/Year toggle | Chart bars re-height | 500ms height | cubic-bezier(.34,1.5,.64,1) | measured styles |
| Submit | Contact form | Button state change, thank-you swap | not recorded | not recorded | not observed |

Rendered-capture evidence: at desktop width the capture recorded 3,038 raw animation events, of which 1,999 were genuine started animations after excluding consent, loader, and spinner artefacts (none were found); the most common genuine durations were 200ms, 280ms, 320ms, 350ms, 450ms, and 700ms, dominated by opacity, transform, background-colour, width, and height transitions. At mobile width it recorded 550 raw events and 447 genuine started animations, most commonly 350ms, 300ms, 450ms, 700ms, and 250ms. Looping ambient animations (orb float, ping ring, typing dots, chart bars) were running on both viewports at load. No consent control was clicked or observed in the capture click list; the only controls exercised were language toggles and the assistant orb. Page height measured about 48,341px on desktop and 54,965px on mobile, confirming an exceptionally long scroll narrative. Live browsing beyond the rendered capture was not available, so hover feel, assistant answers, and form submission remain unobserved and are specified above as simulations.

Reduced motion: looping pulses, morphs, pings, marching dashes, and scroll-scrubbed transforms all settle to static end states; content must never depend on animation to become visible.

## Responsive

Two rendered widths anchor this specification: a desktop capture at 1440×900 and a mobile capture at 390×844; intermediate widths were not rendered and are specified from measured breakpoints only. Measured breakpoints cluster at 1180, 1100, 980, 900, 760, 640, and 560px, with the main layout change at 980px and small-phone tightening at 560px. Above 980px: multi-column grids, side-by-side hero, pinned scroll chapters, dock centred at the bottom. At and below 980px: single-column stacking, hero phone below the headline, chapter beats become sequential full-width panels, package and competence cards stack, the dock shrinks to icon-led items, and the assistant panel becomes a bottom sheet. At 560px and below: display type steps down via its clamp minimums, gutters narrow, the scorecard table scrolls horizontally or collapses to scorecards, and tap targets stay at least 44px. Hover-only effects must have tap equivalents; nothing essential may hide behind hover. Honest limit: tablet widths between the two captures are inferred from breakpoints, not directly observed.

## What does not exist

No light theme or theme toggle. No pricing in currency. No real client logos, names, or testimonials with named people. No blog index, search, or account login. No cookie or consent banner. No autoplaying sound; any voice feature is an opt-in simulated toggle. No live chat backend, no real form endpoint, and no analytics behaviour is specified or required. Inner pages beyond this homepage — case detail, academy, daily briefing — exist only as links to reserved example domains and are not part of this build.

## Build

Build one self-contained page: semantic landmarks (header, nav, main, sections with aria-labelledby, footer), CSS custom properties for the seven palette values, fluid clamp type, and vanilla JavaScript for scroll progress (IntersectionObserver plus a rAF-throttled scroll handler driving CSS variables), the territory accordion, scorecard selection, chart toggle, menu overlay, assistant simulation, and form validation. Placeholder media are divs with role="img" and descriptive aria-labels. Keep the dock and orb fixed with safe-area padding on mobile. Ensure the page works with JavaScript disabled as a readable static document: all sections present, dashboard shown finished, scorecard first row expanded. Target a single file with no external requests.

## Verify

Check at 1440×900 and 390×844: hero reads in one viewport with phone and result chip visible; dock never covers the contact form submit; each chapter beat is reachable by scroll and by keyboard; territory panels open one at a time; scorecard rows switch detail content and bars; chart toggle changes bar heights; menu overlay traps and returns focus; assistant chips append canned answers; form validates and shows its thank-you state; reduced-motion emulation stops all loops and shows finished states; no horizontal scrollbar at either width; colour audit finds only the seven listed hex values; text audit finds no real brand, client, or person names and only reserved example domains.
