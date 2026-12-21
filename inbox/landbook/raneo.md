---
title: Kavella Works
sourceUrl: https://www.raneo.co
siteType: Agency & Studio
author: agot
tags: automation agency, small business, blue editorial, tabbed services, site search
---

# Kavella Works

## Role

You are a senior front-end engineer and motion designer building a single-page agency homepage for a fictional automation and artificial-intelligence studio serving small and mid-sized companies. Work from measured values only: every colour, size, duration, delay, stagger and easing below is an exact number taken from a capture pass over the served page, its stylesheets and its scripts, plus a rendered-animation capture. Anything marked "not recorded" must use the stated fallback instead of an invented flourish. Motion rows carry a source label: CDP (recorded from the running page), CSS (read from the served stylesheet), JS (read from a script literal), live (observed behaviour), or not recorded.

Capture outcome, stated plainly: the rendered-animation capture succeeded on the first attempt and recorded twenty animation events, including five texture-band loops, three progress-bar animations and twelve diagnostic-card animations. That count is the authority for the rows labelled CDP in the motion table; where a rendered value and a stylesheet value disagree, the rendered value wins.

## Goal

Build the homepage of Kavella Works, a fictional two-person automation agency based in the invented city of Valmere. The page is a light, editorial, blue-accented marketing page with a strict rhythm: a thin announcement bar, a sticky header with mega-menu and full site search, a hero with three auto-rotating workflow tabs, a three-step method section with prices written in words, a highlighted case study, an eight-service tabbed explorer with animated product mock-ups, a four-card self-diagnostic, a comparison table against doing it yourself and against hiring a consultant, a founder quote, a seven-sector carousel with metrics, a three-tool showcase, three resource articles, a seven-question accordion, a closing contact banner and a five-column footer. All names, companies, places, prices and copy in your build are the fictional ones written below.

## Rules

- Fictional content only. Use the name Kavella Works, the invented services, sectors, tools, articles and copy exactly as written. Do not substitute real people, real companies, real software products or real places.
- No currency symbols and no currency codes anywhere. Every amount is written out in words, for example "one thousand nine hundred euros before tax".
- Media are labelled placeholder boxes, never photographs of people. Screenshots, covers and portraits are tinted placeholder panels with centred labels such as "Workflow screen placeholder, 16:10". Founder portraits are illustrated-avatar placeholder panels with initials, not photos.
- Contact details are fictional. The only email address is hello@kavellaworks.example and it must appear mid-sentence, never at the end of a sentence. No telephone numbers and no postal addresses.
- Specific numbers only: pixel sizes, hex colours, millisecond durations and named easings from this specification. Do not use vague motion words in code comments or class names.
- Self-contained build: one page, hand-written CSS and JavaScript. The scroll-animation library named in the motion section may be loaded from a public CDN, with the free alternative named there; everything else is hand-written. No video element exists on this page: the served markup contains zero video tags, zero canvas elements and zero iframes, so do not add any.
- Respect prefers-reduced-motion: reduce by applying the fallback column of the motion table. The measured stylesheet zeroes its duration tokens under reduced motion; keep that behaviour.
- Keyboard access: every interactive element is reachable by tab, the search overlay and mega-menu close with Escape and return focus to their trigger, accordion triggers expose expanded state, and focus rings use a 2px solid #0144f5 outline offset by 2px.
- The original copy is French; your build is entirely in English, paraphrased as written below. Do not leave French labels in the interface.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet custom properties:

- Primary blue #0144f5: accent, links, primary buttons, progress bars, focus rings.
- Blue tint #2a62f7: hover and secondary accent states.
- Near-black #161616: primary text on light, dark section background.
- Dark grey #2a2a2a: raised panels on dark.
- Mid grey on light #707070: secondary text on light backgrounds.
- Mid grey on dark #919191: secondary text on dark backgrounds.
- Medium grey #d6d6d6: hairlines and disabled states.
- Light grey #f5f5f5: alternating section background.
- White #ffffff: page background and text on blue or black.
- Error coral #ff7a6b: form error and status accents only.
- Translucent borders: white at twelve percent and twenty-four percent on dark, near-black at twelve percent on light, dashed hairlines built from a 4px dash and 4px gap repeating gradient.

Type: headings use a geometric sans stack ("Google Sans", system-ui, sans-serif) and body copy uses "Inter", system-ui, sans-serif; if those faces are unavailable, fall back to system-ui without changing sizes. Measured scale: H1 clamp(2.5rem, 1.818rem + 2.909vw, 4rem), line-height 1.1, letter-spacing -0.02em; H2 clamp(2rem, 1.545rem + 1.939vw, 3rem), line-height 1.1, letter-spacing -0.02em; H3 clamp(1.5rem, 1.273rem + 0.97vw, 2rem), line-height 1.2; H4 clamp(1.25rem, 1.136rem + 0.485vw, 1.5rem), line-height 1.3; body large clamp(1.125rem, 1.068rem + 0.242vw, 1.25rem), line-height 1.4; body medium 1rem; body small 0.875rem; body extra-small 0.75rem, all line-height 1.4. Eyebrow labels are bracketed text such as "[ How we work ]" in 0.875rem medium weight, often blue on light or white on dark. On a 390px-wide viewport the rendered H1 measured 40.43px with no horizontal overflow; reproduce that by keeping the clamp formula rather than a fixed mobile size.

Motion tokens, measured: fast 200ms, base 350ms, exit 400ms, call-to-action 550ms with a 12ms per-letter stagger, hover-soft 575ms, slow 600ms, tabs 700ms, slower 1200ms. Easings: out cubic-bezier(0.22, 1, 0.36, 1); out-expo cubic-bezier(0.16, 1, 0.3, 1); in-out cubic-bezier(0.65, 0, 0.35, 1); call-to-action cubic-bezier(0.76, 0, 0.24, 1); call-to-action-soft cubic-bezier(0.25, 1, 0.5, 1); hover-soft cubic-bezier(0.37, 0, 0.63, 1); smooth cubic-bezier(0.33, 1, 0.68, 1); spring cubic-bezier(0.34, 1.56, 0.64, 1). Under reduced motion every duration token resolves to 0ms.

Layout: content column centred with generous side gutters, sections separated by hairlines or by background change between white, #f5f5f5 and #161616. Cards use 16px to 24px corner radius, 1px hairline borders and flat fills; shadows appear only on hover for cards and on the search panel. Buttons are pills. Tags are small pills with a translucent fill.

## §2 Announcement bar and header

A thin top bar sits above the header: left, a "New" pill followed by the text "New: SiteLedger, three-dimensional site-progress tracking for builders"; right, a short line noting the latest published example. When the accent state is set, a blue underline sweep runs once across the bar: 600ms, in-out easing, 350ms delay, fill backwards (CSS). An arrow link at the bar edge slides its arrow track on hover over 550ms with the call-to-action easing.

The sticky header holds, left to right: the wordmark "Kavella" with a blue square mark, primary navigation (Services, Case studies, Pricing, Tools, Resources, About), a search button with a magnifier icon, and a primary pill button "Contact us". Navigation links fade opacity over 350ms with the out easing on hover; items with children show a caret that rotates over 350ms. The primary button is the signature rolling-letter button: each letter is duplicated in a clipped column and translates upward on hover, 550ms, cubic-bezier(0.76, 0, 0.24, 1), delayed by letter index multiplied by 12ms; the button background, text colour and shadow transition over 550ms with cubic-bezier(0.25, 1, 0.5, 1), and the whole button scales slightly over 400ms with the same soft easing. An arrow track inside the button slides in the same 550ms rhythm. A skip link "Skip to content" is visually hidden until focused, then transforms into view over 200ms.

Mega-menu: hovering or focusing Services, Tools or Resources opens a full-width panel under the header. The panel reveals with a clip-path inset animation, 600ms, out-expo; its backdrop fades over 350ms. Inner columns (services list, sectors list, software list, latest example card) rise and unclip with a stagger: delay equals column index multiplied by 60ms plus item index multiplied by 35ms, duration 600ms, out-expo. Closing reverses with a 400ms in-out clip after a 250ms exit delay, and the backdrop fades out over 350ms after the same 250ms delay. Hovering a mega-menu link softens sibling links: opacity and colour transition over 575ms with cubic-bezier(0.37, 0, 0.63, 1). A case card inside the menu shifts its arrow over 350ms on hover. Script behaviour measured in the header bundle: opening and closing the panel height is animated with the Web Animations API over 600ms with cubic-bezier(0.16, 1, 0.3, 1) (JS literal), so implement the height tween in script and the clip reveal in CSS, matching those numbers.

Search overlay: the search button opens a full-screen overlay with a large input, grouped results (services, sectors, software) and a close button. Opening: backdrop opacity 350ms out; panel clip-path 600ms out-expo; each result row animates in with a keyframe from translateY(16px) and a bottom-clipped inset to no transform and no clip, 600ms, out-expo, delay 120ms plus item index capped at twelve multiplied by 35ms, fill backwards (CSS). A highlight glide element moves behind the hovered result, transitioning translate, width, height and opacity over 350ms with the soft call-to-action easing. Closing: rows transform and clip out over 400ms in-out, panel clips over 400ms in-out after a 250ms delay, backdrop fades over 350ms after 250ms, and visibility flips after the combined exit. The script also tweens result-list height and highlight position with the Web Animations API over 600ms (JS literal, two call sites). Escape closes and restores focus; typing filters the grouped list live.

Mobile header: below the 64rem breakpoint the navigation collapses behind a burger toggle whose two lines morph over 350ms out-expo; the menu panel fades and translates over 350ms out, sub-menus expand with a grid-template-rows transition over 600ms out-expo, and carets rotate over 350ms.

## §3 Hero with rotating workflow tabs

The hero is on white with a faint animated texture: diagonal bands drift across a clipped layer, each band running a 14000ms linear infinite keyframe from a negative offset to a positive offset with a fixed skew; the rendered capture recorded five such bands with negative delays between about -8770ms and -2400ms, so the field is already mid-drift on load (CDP). Keep five bands, each with its own negative delay in that range, low-opacity blue-grey fills, pointer-events none.

Copy block: H1 "Artificial intelligence and automation, working for small companies." set in two lines with the second line indented; supporting paragraph "An automation and artificial-intelligence agency in Valmere: we understand how your company works, we install the tools that are missing, and we stay so it keeps running." Two buttons: primary rolling-letter "Contact us" and secondary "See the case studies".

Below the copy, three workflow tabs: "Automations", "Bridges between software", "Custom applications". Each tab shows a one-sentence scenario: an invoice arriving by email is read, checked and recorded in the accounting tool with no retyping; a bridge links the customer system and the accounting tool so a signed quote becomes an invoice and a received payment returns to the customer record; a scheduling application is built for a heating company so jobs land directly in technician calendars. The active tab carries a progress bar that fills by scaleX from 0 to 1 over 12000ms linear, then the next tab activates automatically; the rendered capture recorded exactly one such 12000ms linear progress animation (CDP). A pause button toggles the rotation; its colour transitions over 350ms. Tab background and text colour transition over 350ms out; the scenario panel cross-fades opacity over 600ms out. Clicking a tab restarts its 12000ms progress. A decorative graphic layer behind the panel fades opacity over 1200ms out when the hero enters.

## §4 Method: three steps with prices in words

Eyebrow "[ How we work ]", H2 "Understand, set up, make it last." and a lead line: three steps, from diagnosis to hours saved, and the client decides whether to continue at the end of each step. A "See pricing" link sits at the section edge.

Three numbered cards in a row on desktop, stacked on mobile:

1. Step one, Understand. Half a day on site to find where automation and artificial intelligence would save time. Price line: "Diagnosis, free of charge." Link: "Start with the diagnosis".
2. Step two, Set up. Assistants, automations and bridges between existing software, live in three to eight weeks. Price line: "Projects, from one thousand nine hundred euros before tax." Link: "Set up my project".
3. Step three, Make it last. The team trained on site, then a monthly check-in and tracking of hours saved. Price line: "Monthly support, from one thousand euros before tax per month." Link: "See monthly support".

Each card has a large index numeral, a hairline top border that turns blue on hover, and a placeholder illustration panel labelled "Step illustration placeholder". Card hover raises a soft shadow over 350ms out. Reveal on scroll uses the shared reveal behaviour described in the motion section; the exact reveal duration for these cards was not separately recorded, so use 600ms out-expo with a 60ms stagger between cards as the stated fallback.

## §5 Highlighted case study

Eyebrow "[ Case studies ]", H2 "What it looks like inside a small company." A wide centred case card: tags "Industry" and "Automation", H3 "The end of retyping purchase orders.", summary "How a forty-five-person industrial company recovered six hours a week in three weeks of project work, without changing its enterprise system.", and a link "Read the example". The card cover is a placeholder panel labelled "Case cover placeholder, 16:9"; on hover the cover image area scales slowly, transform over 1200ms with the smooth easing cubic-bezier(0.33, 1, 0.68, 1) (CSS). A text link under the card reads "All case studies" with a sliding arrow track over 550ms.

## §6 Eight services, tabbed explorer

Eyebrow "[ Our services ]", H2 "Eight ways to give you time back.", link "All our services". A vertical tab list on the left (accordion on mobile) and a stage panel on the right. The eight services, each with a two-line summary:

1. Diagnosis and framing: half a day on site to measure what costs hours.
2. Task automation: repetitive tasks run by themselves while teams keep control.
3. Bridges between software: tools exchange data so nothing is retyped by hand.
4. Custom applications: the missing tool for the trade, built around real habits.
5. Plugins and extensions: what current software lacks, added without replacing everything.
6. Optimising existing tools: current tools tuned properly and finally used in full.
7. Supervised artificial-intelligence assistants: useful, bounded and checkable, connected to company data.
8. Team training: teams understand what runs and can evolve it themselves.

Selecting a tab expands its description: grid-template-rows, opacity and margin transition over 700ms with the in-out easing for the description, colour over 350ms out; tab padding also transitions over 600ms out-expo. The active tab shows a progress bar filling by scaleX over 10000ms linear, then auto-advances; the rendered capture recorded one 10000ms linear service-progress animation (CDP). The stage panel cross-fades opacity over 600ms out, and the active visual fades in over 600ms out when it is not running its internal animation. An intersection observer with threshold 0.25 starts the auto-advance only when the section is visible (JS literal).

Each service stage contains an animated mock-up built from labelled placeholder panels and small data rows. Reproduce these eight scenes with fictional data: a time-audit table (order entry six hours, customer follow-ups one hour forty-five, order checking one hour thirty, inbox handling forty-five minutes, total ten hours a week) with animated bars; an automation flow (when a purchase order arrives by email, then read the document references and quantities, result order created in the enterprise system, ten orders handled today with no retyping); a bridge diagram between enterprise system and customer record for the fictional client "Harbourline Industries" with status "Order approved"; a site-visit report card (intervention on Wednesday, meter reading, before-and-after photo placeholders, customer signature, send report, office receives a complete signed report ready to invoice); a quote builder inside a customer record (four lines, five percent discount, three-week lead time, total written in words, generate-quote button); a plugin speed comparison (billing tool load time from eleven seconds to one point four seconds, eight times faster); an assistant card preparing an order from an incoming email (forty parts, known reference, usual quantity, validate button); and a training-day agenda (four timed sessions, attendee initial chips, one working use case per person). The diagnostic scene bars and values animate with the Web Animations API over 10000ms linear, matching the service rotation: the rendered capture recorded four bar animations, four value animations, one card, one footer, one select and one select-tag animation, all 10000ms linear (CDP). Implement the scene timeline as a 10000ms linear loop synchronised with the active tab, restarting on tab change, paused when the section leaves the viewport.

## §7 Self-diagnostic, comparison, quote

Self-diagnostic: eyebrow "[ Self-diagnosis ]", H2 "Do you recognise yourself?" Four numbered cards: someone retypes data from one tool into another; a shared spreadsheet has become a critical tool; the tools do not talk to each other (customer system ignores accounting, stock ignores orders); the same tasks return every week. Each card has a short explanation and a large index numeral. A primary "Contact us" rolling-letter button closes the section. Card hover border and shadow transition over 350ms out.

Comparison: eyebrow "[ Do it yourselves? ]", H2 "Already using a chat assistant? That is a good start." Lead: fine for writing and summarising; for company software and the whole team, more is needed. A three-column comparison table: "Yourselves" (chat assistants), "A consultant" (audit and recommendations), "Kavella Works" (from diagnosis to follow-up). Five rows, each cell marked planned, partly or not planned with a short note: connected to your software; data protected; team trained; hours saved measured; maintenance. The Kavella column is highlighted in blue tint #2a62f7 at low opacity with blue markers. A link offers a comparison of three assistant providers, renamed generically as "Which assistant provider to choose".

Quote: a large statement on a dark #161616 band: "We do not sell technology. We sell recovered time." Supporting line: recovered time is money returning to the company, sometimes by automating what exists, sometimes by building the missing tool. Two founder cards with illustrated-avatar placeholder panels, fictional names "Maren Solberg, chief executive" and "Tomas Lindqvist, chief operating officer", each with an external-profile link label. Role text colour transitions over 350ms out on hover. A link reads "Learn more about Kavella Works". The texture bands from the hero reappear faintly on this dark band with the same 14000ms linear drift.


## §8 Sectors carousel, tools, resources

Sectors: eyebrow "[ Our sectors ]", H2 "Examples, sector by sector." Seven sector tabs: Industry, Food production, Accounting, Transport and logistics, Construction, Marketing, Non-profit. The active tab shows a progress bar filling by scaleX over 8000ms linear before auto-advancing; the rendered capture recorded one 8000ms linear sector-progress animation (CDP). Tab text colour transitions over 350ms out. The card track translates horizontally over 900ms with cubic-bezier(0.76, 0, 0.24, 1) (CSS), with an instant class that removes the transition when wrapping around. Each sector card carries a service tag, an "Example" label, a problem headline, a read link and three metrics. Use these fictionalised metrics: industry, unplanned stops divided by three, four hours of searching avoided weekly, twenty-two machines tracked; food production, forty-five minutes of counting removed nightly, ninety-two percent fewer out-of-stock sales, three tools connected; accounting, one hundred fifty hours of sorting avoided monthly, twelve hours returned per employee monthly, three hundred twenty client files; transport, sixty-nine percent fewer office calls, three hours of entry removed daily, six weeks from diagnosis to deployment; construction, ten minutes per quote, eighty percent fewer price errors, thirty-three percent more quotes sent monthly; marketing, fourteen hours returned to project leads monthly, fifteen reports prepared automatically, zero figures copied by hand; non-profit, three hours returned to coordination weekly, three hundred fifty families supported, sixty volunteers scheduled. Card covers are placeholder panels labelled "Sector cover placeholder, 4:3" and scale on hover over 1200ms smooth.

Tools: eyebrow "[ Tools ]", H2 "See a tool we built." Three tool cards named "Kavella OS", "SiteLedger" and "Station Four", each a placeholder screen panel with a one-line description and a tag link. Card background and shadow transition over 350ms out on hover; the card icon fades over 350ms out. A link reads "All our tools".

Resources: eyebrow "[ Resources ]", H2 "What we learn by building.", link "All our resources". Three article cards with kind and reading time: a guide, five minutes, about receiving a chat alert for every large shop order; an article, six minutes, five questions before connecting an assistant to internal documents; an article, five minutes, what an artificial-intelligence audit costs, from free to ten thousand euros before tax, with amounts written in words. Cover placeholder panels scale on hover over 1200ms smooth; card content border colour transitions over 350ms out.

## §9 Questions, contact banner, footer

Questions: eyebrow "[ Frequently asked questions ]", H2 "The questions people ask before signing." Seven accordion items: what if it breaks after you leave; do we become dependent on you; how much does it cost; do you use artificial intelligence; where does our data go; there are only two of you, is that enough; where are you based. Answers, paraphrased: three months of free fixes after go-live, then optional monthly support from one thousand euros before tax per month with no imposed term, everything documented with access handed over; no dependence, code delivered into a repository in the client name with documentation; starting prices from one thousand two hundred euros before tax for training to five thousand euros before tax for an application, diagnosis free, fixed price after diagnosis; artificial intelligence only where it helps, a human validates every result; European hosting by default, documented data flows; two people is enough for three-to-eight-week projects because clients speak directly to the builders; based in Valmere, travelling nationally with travel included in the price. Accordion mechanics: answer grid-template-rows and margin transition over 600ms out-expo; inner content opacity over 350ms out, with visibility delayed by 600ms when closing; the plus icon bars transform and fade over 350ms out and its chevron rotates over 600ms out-expo; trigger colour transitions over 350ms out. Only one item open at a time.

Contact banner: eyebrow "[ Contact ]", H2 "Thirty minutes to know whether we can help." Supporting line inviting the visitor to describe what wastes their time, promising an honest view on whether it is worthwhile and the order of magnitude of the budget. Primary rolling-letter "Contact us" button, plus a sentence offering direct email at hello@kavellaworks.example for readers who prefer writing first. The banner sits on blue #0144f5 with white text and faint texture bands drifting at 14000ms linear.

Footer: tagline "Artificial intelligence and automation working for small companies, from diagnosis to hours saved." with a contact button, then five link columns: Services (the eight services), Sectors (the seven sectors), Agency (About, Artificial-intelligence diagnosis, Pricing, Contact, professional network, social network, Careers soon), Tools (the three tools), Resources (Articles, Case studies, Comparisons, Practical guides, Glossary, Integrations), and an integrations column listing four fictional connected products plus "All integrations". Footer links transition colour over 350ms out on hover. Bottom row: copyright line with the year two thousand twenty-six written as digits in the year only, and a Privacy link. Tag links elsewhere on the page transition background and shadow over 350ms out; generic icons transition colour and stroke width over 350ms out; arrow-loop tracks slide over 550ms with the call-to-action easing.

## §8A Motion Table

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Texture bands, always running | translateX offset with fixed skew, loop | 14000ms, negative delays about -8770ms to -2400ms, five bands | linear | CDP |
| 2 | Hero tab progress, auto-rotate | scaleX 0 to 1 | 12000ms, no delay | linear | CDP |
| 3 | Service tab progress, auto-advance | scaleX 0 to 1 | 10000ms, no delay | linear | CDP |
| 4 | Sector tab progress, auto-advance | scaleX 0 to 1 | 8000ms, no delay | linear | CDP |
| 5 | Diagnostic scene bars and values, tab active | bar width and value emphasis, loop with tab | 10000ms, twelve animations | linear | CDP |
| 6 | Announcement accent sweep, accent state set | underline opacity and width | 600ms, 350ms delay, backwards fill | cubic-bezier(0.65, 0, 0.35, 1) | CSS |
| 7 | Rolling-letter button letters, hover | translateY 0 to -100 percent per letter | 550ms, stagger index times 12ms | cubic-bezier(0.76, 0, 0.24, 1) | CSS |
| 8 | Primary button surface, hover | background, colour, shadow; scale | 550ms; scale 400ms | cubic-bezier(0.25, 1, 0.5, 1) | CSS |
| 9 | Header links and caret, hover and open | opacity; caret rotate | 350ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 10 | Mega-menu panel, open | clip-path inset closed to open | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| 11 | Mega-menu items, open | translateY and clip reveal | 600ms, delay column times 60ms plus item times 35ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| 12 | Mega-menu and search exit | clip-path and backdrop opacity | 400ms and 350ms after 250ms delay | cubic-bezier(0.65, 0, 0.35, 1) | CSS |
| 13 | Mega-menu sibling dimming, hover | opacity and colour | 575ms | cubic-bezier(0.37, 0, 0.63, 1) | CSS |
| 14 | Mega-menu and search height tween, open and close | height between measured values | 600ms | cubic-bezier(0.16, 1, 0.3, 1) | JS |
| 15 | Search result rows, open | translateY 16px to 0, clip inset to none | 600ms, delay 120ms plus index capped at 12 times 35ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS |
| 16 | Search highlight glide, hover | translate, width, height, opacity | 350ms | cubic-bezier(0.25, 1, 0.5, 1) | CSS |
| 17 | Mobile menu and sub-menu, toggle | opacity and transform; grid rows | 350ms; 600ms | out; out-expo | CSS |
| 18 | Hero scenario panel, tab change | opacity cross-fade | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 19 | Service description expand, tab select | grid rows, opacity, margin | 700ms; colour 350ms | in-out; out | CSS |
| 20 | Service stage visual, tab change | opacity fade in | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 21 | Sector track, tab change | translateX between cards | 900ms | cubic-bezier(0.76, 0, 0.24, 1) | CSS |
| 22 | Card covers, hover | scale 1 to about 1.05 | 1200ms | cubic-bezier(0.33, 1, 0.68, 1) | CSS |
| 23 | Accordion answer, toggle | grid rows and margin; inner opacity | 600ms; 350ms, visibility delay 600ms closing | out-expo; out | CSS |
| 24 | Accordion icon, toggle | bar transform and opacity; chevron rotate | 350ms; 600ms | out; out-expo | CSS |
| 25 | Skip link, focus | transform into view | 200ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 26 | Scroll reveal, section entry | opacity and translateY, fallback values | 600ms, 60ms stagger fallback | cubic-bezier(0.16, 1, 0.3, 1) | not recorded |
| 27 | Smooth scrolling and scroll-triggered scenes | scroll-linked progress | not recorded | not recorded | JS |

Library note: the script bundles reference a scroll-animation library with scroll triggers (GSAP with ScrollTrigger) for scene work, and the header, search and service code uses the native Web Animations API and intersection observers. You may load GSAP plus ScrollTrigger from a public CDN, or use the free alternative of intersection observers plus the Web Animations API with the same durations; the visible result must match the table either way. No spring library was verified; the spring easing token cubic-bezier(0.34, 1.56, 0.64, 1) exists in the stylesheet for small pop states. Reduced-motion fallback for every row: duration tokens resolve to 0ms, auto-rotation stops on the first tab, texture bands are static, and all content is visible without scrolling triggers.

## Responsive

Measured breakpoints: 47.99rem (about 768px), 63.99rem (about 1024px), 79.99rem (about 1280px), plus a 64rem to 89.99rem band and hover-capable media queries for pointer-only effects. At or below 63.99rem: header navigation collapses to the burger menu, the services explorer becomes a stacked accordion with the stage below the active tab, method cards stack, the comparison table scrolls horizontally inside its container with the first column sticky, and footer columns wrap two per row. At or below 47.99rem: H1 follows the clamp to about 40px at 390px width with no horizontal overflow (rendered capture), hero tabs become a horizontal scroll row, sector cards take most of the viewport width with the next card peeking, diagnostic cards stack, and the contact banner button stretches full width. Hover-only effects (rolling letters, cover scale, sibling dimming) are disabled where hover is unavailable; tap targets stay at least 44px tall. One measured rule combines the small breakpoint with a no-preference reduced-motion query, meaning small-screen entrance motion only runs when the visitor has not requested reduced motion; keep that guard.

## What does not exist

No video element, no canvas, no iframe, no embedded map, no chat widget, no cookie banner in the served markup, no pricing table beyond the three method price lines and the answers, no blog index on this page, no client logo wall, no testimonial carousel (one quote band only), no dark-mode toggle, and no language switcher. Do not invent any of these. The search overlay, mega-menu and mobile menu exist in markup but start closed; they are states, not separate pages.

## Build

Build one self-contained page with semantic landmarks: announcement bar, header with navigation, main with twelve sections in the order above, footer. Use CSS custom properties for the palette, type scale and motion tokens exactly as measured. Implement tabs, accordion, mega-menu, search overlay and carousels in vanilla JavaScript with intersection observers gating auto-advance (threshold 0.25 for services), pause controls for every auto-rotating element, and visibility-change pausing. Placeholder panels carry centred labels and the correct aspect ratios. All copy is the fictional English copy in this specification; amounts are written in words; the single email address appears mid-sentence.

## Verify

Check before finishing: header fields valid with five tags on one comma line; twenty rendered animation events are accounted for by the CDP rows; hero, service and sector progress durations are 12000ms, 10000ms and 8000ms linear; texture bands run 14000ms linear with negative delays; rolling letters stagger at 12ms over 550ms; mega-menu and search exit after a 250ms delay; accordion opens one item at a time over 600ms; no currency symbols or codes; no real brand, person, product or place names; email only mid-sentence; reduced motion zeroes durations and stops rotation; 390px viewport shows about 40px H1 with no horizontal overflow; keyboard focus is visible and Escape closes overlays.
