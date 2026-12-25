---
title: Solo Circuit
sourceUrl: https://loopsii.com/?utm_source=cssda&utm_medium=referral&utm_campaign=listings
siteType: Tech & SaaS
author: agot
tags: saas, freelancer-tools, dashboard, lime-accent, scroll-storytelling
---

# Solo Circuit

## Role

You are a senior product-marketing front-end developer building a long, playful, scroll-driven landing page for a solo-worker software product. You are comfortable with a pinned dashboard demonstration, scroll-triggered scenes, a canvas footer, hand-drawn annotation accents, and dense product-interface mockups built from real markup rather than screenshots.

## Goal

Build "Solo Circuit", a fictional all-in-one workspace for freelancers: clients, projects, proposals, contracts, time tracking, call recording with automatic notes, dictation, invoices, and a client portal in one account. The page argues one idea in a loop: a freelancer's work already follows a circuit from first call to final payment, and one connected tool keeps that circuit moving. The visitor scrolls through a hero with a live-looking dashboard, the daily frustrations the product removes, the cost of stitching together six separate tools, six numbered feature scenes, a stage-by-stage feature index, testimonials, one simple plan, a four-loop roadmap, frequently asked questions, and a canvas footer with a looping video backdrop. Every name, company, figure, and quote is fictional, and amounts are written in words.

## Rules

- One long landing page with a fixed navigation, a cookie notice, and a full-screen canvas footer. No other routes are built; sign-up and log-in are placeholder links.
- All copy is fictional. Testimonial people, client companies, invoice references, and figures are invented for Solo Circuit and written out in words where money is involved. No currency symbols anywhere.
- Product screens are built as markup mockups with labelled placeholder avatars and charts. Never use a real product screenshot, a real person's photograph, or a real competitor logo.
- The comparison section names tool categories, not real products: notes and task lists, screen recordings, invoices and contracts, time tracking, meeting notes, and voice dictation.
- Motion is scroll-led and springy, with one signature easing family. Interface mockups animate their internal state, such as timers, progress bars, and invoice rows, rather than sitting as static pictures.
- Handwritten annotations in a casual script voice comment on the interface like margin notes. They are decoration with meaning, never the only carrier of information.
- The plan section has exactly one plan with a monthly and yearly switch. There are no tiers to decode, and the switch must update the stated amounts in words.
- Respect reduced motion: the reference stylesheet removes the dashboard call-to-action rings and the custom scrollbar transitions under a reduced-motion preference; extend that spirit to the scroll scenes as described in the motion section.
- Keep the page usable with JavaScript disabled as far as content order allows: headings, feature text, pricing, roadmap, and questions must read in order without animation.

# Replica Specification

## §1 Palette and type

The palette is a warm off-white page with near-black ink and a single electric lime signal colour, supported by soft pastel scene tints. Measured custom properties:

- Signal lime: #c4f041, with a lighter lime tint #e0f661 for washes and highlights.
- Ink: #000000 as the named black, softened in practice to #1c1c1a for large text and panels.
- Page grey: #f0f0f0, with card greys #e8e8e3, #e8e8e8, #e2e2e2, #d2d2d2, #d0d0d0, and #b4b4b4.
- White: #ffffff for cards raised above the grey page.
- Coral: #fa8e66 and a stronger alert red-pink #ff6e6e for overdue and attention states.
- Apricot: #f3bd77 for warm scene tints.
- Sky: #bce6fa with a deeper steel blue #9ec3d5, plus a bright #8fd8ff for chart accents.
- Sage: #aac2aa for calm confirmation states.
- Hairlines and shadows are black at low alpha, layered from near-invisible to thirty percent, rather than flat grey borders.

Typography uses three voices. Headlines and body share a variable grotesque sans in the Saans family, weights 300 to 900, tight and friendly. Handwritten annotations use a casual script in the Caveat family, weights 400 to 700, scaled up relative to body text so they read as marker notes. Data, timers, invoice references, and labels use a mono in the Geist Mono family, weights 400 to 600. The layout is fluid: a container clamped between 1200px and 2560px, a base font size derived from container width against a 1920 by 900 design canvas, and spacing derived from that font size, so the whole page scales like a poster rather than reflowing at every width. Breakpoints then step the design down at 1023px, 767px, and 479px, with a short-viewport rule for wide but low windows.

Signature easing tokens measured in the stylesheet: a smooth curve cubic-bezier(0.76, 0, 0.24, 1), a scene ease of 800ms cubic-bezier(0.84, 0, 0.16, 1), a faster variant at 600ms with the same curve, and a colour ease of 400ms ease-out. Scroll scenes and panel moves should reuse these tokens instead of inventing new curves.

## §2 Navigation and hero

A fixed navigation carries the wordmark on the left, three anchor links for why, features, and pricing, and a sign-up button in lime. The navigation inverts its ink colour as dark and light sections pass beneath it, using a registered custom property so the colour mix can transition smoothly. A custom scrollbar thumb rides the right edge, changing size and colour with scroll progress; its transitions are removed under reduced motion.

The hero opens with a small line inviting the visitor to start their circuit, a large headline stating one account, all clients, one simple workflow, and a lime sign-up button. A percentage counter and oversized display type set the playful tone, with handwritten annotations pointing at the interface. Below the headline sits the dashboard demonstration: a full product mockup with a sidebar, a start-timer control, a scope-change card showing what changed, why, when, the extra cost in words, and the timeline effect, a feedback card with client comments awaiting reply, an activity feed of uploads and approvals, and a money panel summarising paid, awaiting, and overdue invoices with fictional client rows. Concentric rings pulse outward from the demonstration call to action: four rings run the dash-cta-pulse keyframe over 3800ms linear infinite, offset by negative delays of 950ms, 1900ms, and 2850ms so a ring leaves every quarter cycle. The rings are removed entirely under reduced motion.

## §3 The loop and the frustrations

A statement section repeats the product promise in large type: one app for invoices, time tracking, client calls, proposals, review rounds, recordings, contracts, follow-ups, clients, and deliverables, with the rotating word changing as the visitor scrolls. It explains that, like a personal manager, the product keeps clients, calls, tasks, and hours connected. Four short labels name the territories: edits, time management, communication, and invoices.

Next, a why section explains that the product helps freelance designers and developers run the whole workflow in one app, with less to organise and more time to do the work, because every project follows a familiar circuit. A frustration wall follows: scattered sticky-note complaints such as forgetting to start the timer, hunting for a file, wondering how long a call lasted, checking whether an invoice was sent, asking what changed last round, following up again, questioning profitability, absorbing one more small change, chasing feedback, and reconstructing logged hours. The notes sit at slight rotations on pastel tints, and the section resolves into a repeated sign-up invitation.

## §4 The copy-paste tax

A comparison section argues that a stitched-together workflow costs too much. Six category rows list what a freelancer typically pays each year for separate tools, each amount written in words, followed by the repetitive manual taxes: picking the client and project again, copying scope into the contract, logging call time by hand, and re-typing hours onto the invoice. The rows total to a yearly figure in words across six logins that must be kept in sync. Against that, one panel presents the whole stack in one app, everything connected, with a chain diagram running client, project, call, notes, tasks, hours, invoice, and recording, at a single yearly amount in words. An import panel promises that recordings, meeting notes, documents, and hours move across with dates, projects, and links intact, and that importing twice creates no duplicates. A fourteen-day free trial invitation, no card needed, closes the section.

## §5 Six numbered feature scenes

A pinned or scroll-stepped sequence presents six scenes, each numbered as a fraction of six, with a headline, three or four supporting bullets, and an animated interface mockup.

Scene one, know where the money stands: paid and outstanding income, income goals, project profitability, and unbilled work, shown as a monthly income figure in words, a progress bar toward a goal, and a segmented breakdown of paid, invoiced, unbilled, in-conversation, and gap amounts. Scene two, keep clients in the loop: project progress, deliverables and files, feedback and approvals, and shared updates, shown as a kanban board with not-started, in-progress, client-approval, and done columns carrying priority labels. Scene three, know when more work fits: project schedules, workload and availability, timeline overlaps, and future capacity, shown as a month timeline with free hours per month and the next available start date. Scene four, make extra work count: change requests, included versus billable work, scope history, and extra-work tracking, shown as request cards arriving by chat, by design comment, and captured on a call with a play timestamp. Scene five, put an assistant to work: meetings and transcripts, tasks, time, and clients readable by the visitor's own assistant tools through a connector, shown as a chat exchange that answers what was agreed on a call and quotes the transcript with a play timestamp. Scene six, talk instead of typing: dictation that works wherever text can be typed, spells client names correctly, lays emails out like emails, and offers a hands-free mode, shown as a dictated note becoming a clean formatted email.

Between scenes, a statement invites the visitor to go back to doing the work while the product handles the rest, set up once instead of rebuilt for every client, above a row of repeating project cards.

## §6 Stage-by-stage feature index

A feature index groups everything by project stage. Negotiation: turning a conversation into a project, clients and projects organised by stage, a proposal builder with line-item estimates, agreements clients sign in the browser with an audit trail, and a client portal for approvals and files. Working: screen recordings with a link, transcript, and summary, an ask-anything assistant over calls, documents, and projects, a meeting assistant that records any call without a bot and suggests tasks, time tracking tied to projects and tasks, a timeline with milestones sized for solo work, dictation in any app, and change requests logged, scoped, and billable, marked as coming next where applicable. Closure: time reports exported as documents or spreadsheets, invoices built from tracked time, and a deliverables page with versions shared in the portal. Planning: pre-meeting briefs, a deal pipeline with odds of closing, income goals, and a capacity check, several marked as coming next. Each entry is a card with a small icon, a title, and one sentence; cards lift and recolour on hover using the colour ease.

## §7 Testimonials, plan, roadmap, questions

Testimonials appear as a numbered carousel, one of five, each with a short headline quote, a paragraph, and a fictional name and role such as a design director, a creative director, a developer, a product designer, and a product manager. The same set repeats for the loop. Controls show the current position as a fraction and as a count.

The plan section offers one plan with everything included and a monthly or yearly switch. Monthly is twelve per month; yearly is ten per month billed as one hundred and twenty yearly, saving seventeen percent. Included: unlimited projects, clients, and time tracking; meeting and screen recording with automatic summaries; dictation in any app on desktop; tasks, invoices, and client management; and an assistant to manage the workflow. The trial invitation repeats: fourteen days free, no card needed. The switch animates with the grid-rows and rotate transitions measured at 600ms cubic-bezier(0.65, 0, 0.35, 1), the same curve used by the question accordions.

The roadmap shows four loops without invented launch dates. Loop one, live: clients, projects, task boards, time tracking, timesheets, reports, call and screen recording, notes, tasks, and search. Loop two, live: client portal, estimates, proposals, agreements, timeline, and milestones. Loop three, up next: income goals, deal pipeline, capacity view, change requests, and scope tracking. Loop four, up next: desktop apps out of beta, full web platform in both, and a mobile app. A closing invitation states how many freelancers already use the product, the number written in words, above the sign-up button.

Questions follow as an accordion: whether a bot joins client calls, which computers are needed, what it costs, what happens to recordings and transcripts, whether external assistants can connect, whether dictation replaces typing, and whether a studio can use it as a team. Answers stay plain and specific, including desktop system requirements in general terms and the promise that meeting content never trains third-party models. Accordion panels open with grid-template-rows over 600ms cubic-bezier(0.65, 0, 0.35, 1) while the indicator rotates on the same timing.

## §8 Footer canvas and cookie notice

The footer is a full-screen scene: a fixed canvas behind the final section plays a looping placeholder video backdrop triggered when the footer enters view, with oversized words rising at different parallax rates, each word translated by a multiple of a scroll progress variable. Social links, a copyright line with the fictional brand and year, and privacy and terms links sit above the canvas. A cookie notice explains that cookies keep the site working and measure use, with a privacy link and an acknowledgement button; it is pointer-transparent except for its controls so it never blocks the page.

## §8A Motion Table

Capture honesty: there was no live browser observation for this build. A rendered animation capture was attempted three times: the standard load variant timed out waiting for full load, and the domcontentloaded variant with media blocked, repeated with hover and scroll interaction, each recorded four genuine animation events, all of them the dashboard call-to-action rings. That thin count is expected and stated plainly: the scroll scenes are driven by a script animation library that writes inline styles, which the capture does not report as animation events. Scroll-scene timings below are therefore labelled JS-measured from the script bundle, stylesheet timings CSS-measured, and only the rings CDP-rendered. The library stack found in the bundle is an animation core with a scroll-trigger plugin, a smooth-scroll helper, and custom-ease and draw-svg plugins loaded as separate chunks.

| Trigger | Element / property | From to | Duration / delay / stagger | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| Always | Dashboard call-to-action rings, scale opacity | small opaque to large faded | 3800ms infinite, negative delays 0ms, 950ms, 1900ms, 2850ms | linear | CDP |
| Scroll into scene | Headline and card entrances, transform opacity | offset faded to rest | 800ms typical, some 1000ms and 1100ms | scene ease cubic-bezier(0.84, 0, 0.16, 1) token | JS |
| Scroll into scene | Smaller element entrances, transform opacity | offset faded to rest | 300ms, 400ms, 500ms, 700ms variants | library default with custom ease chunks | JS |
| Scroll stagger | List and card groups, transform opacity | offset faded to rest in sequence | stagger 40ms and 50ms per item, one capped function stagger | library default | JS |
| Long scene | Hero or footer statement, transform opacity | offset faded to rest | 1900ms | scene ease token | JS |
| Hover | Cards and buttons, background colour border radius | rest tint to hover tint | 500ms, width 900ms on the growing element | ease, smooth cubic-bezier(0.76, 0, 0.24, 1) for width | CSS |
| Hover | Navigation and links, background colour colour | rest to hover | 300ms and 500ms variants | ease-out | CSS |
| Hover | Lifted elements, translate | rest to raised | 450ms | cubic-bezier(0.3, 1.3, 0.4, 1) | CSS |
| Hover | Scaling elements, scale | rest to enlarged | 300ms | smooth cubic-bezier(0.76, 0, 0.24, 1) | CSS |
| Open question | Accordion panel, grid-template-rows | closed row to open row | 600ms | cubic-bezier(0.65, 0, 0.35, 1) | CSS |
| Open question | Accordion indicator, rotate | pointing down to up | 600ms | cubic-bezier(0.65, 0, 0.35, 1) | CSS |
| Switch plan | Billing switch knob and labels, rotate rows | monthly to yearly | 600ms | cubic-bezier(0.65, 0, 0.35, 1) | CSS |
| Scroll | Custom scrollbar thumb, size colour | rest to active | 150ms width and height, 600ms opacity | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| Scroll | Navigation ink inversion, colour mix | dark ink to light ink | tied to section position | registered property transition | CSS |
| Reveal | Fading panels, opacity translate | hidden offset to shown | 400ms opacity, 600ms translate | ease-out, cubic-bezier(0.65, 0, 0.35, 1) | CSS |
| Reveal | Soft panels, opacity | 0 to 1 | 300ms and 400ms and 600ms variants | ease-out | CSS |
| Hover | Shadowed cards, box-shadow | flat to lifted shadow | 400ms | ease-out | CSS |
| Footer scroll | Footer words, translate | lowered to raised at different rates | scroll-linked, multiples of progress variable | linear with scroll | CSS |
| Footer in view | Footer video backdrop, playback | paused to looping | triggered on entry | none | JS |
| Reduced motion | Call-to-action rings, animation | pulsing to none | removed | none | CSS |
| Reduced motion | Scrollbar transitions | animated to none | removed | none | CSS |

Reduced-motion fallback to implement beyond the measured removals: disable smooth scrolling, present each numbered scene in its final state without pinning, stop the rotating hero word, hold footer words at rest, and keep accordions and the billing switch instant but functional. The script bundle contains a reduced-motion check, so gate the scroll scenes on the same preference.

Library note: the measured stack is an animation library with scroll triggering, custom eases, and a smooth-scroll helper. A free alternative with the same feel is the Web Animations API plus IntersectionObserver for entrances and native scroll-driven animations for the footer parallax, reusing the 800ms scene ease and 40ms to 50ms staggers; the accordion and switch need no library at all.

## Responsive

Measured breakpoints: 1023px for tablet, 767px for large phones, and 479px for phones, plus a short-viewport rule for wide low windows and hover-capability rules that separate fine and coarse pointers. Because type and spacing derive from container width, the page first scales down as a poster, then the breakpoints restack: the dashboard mockup simplifies to its key cards, the six scenes become a vertical sequence with the mockup under the text, the comparison rows wrap, the feature index drops to one column, testimonials show one card with its counter, and the roadmap loops stack. A rendered mobile pass at 390 by 844 showed no horizontal overflow; the small measured heading size there reflects the fluid scaling system rather than a fixed phone size, so set a sensible minimum headline size in the build while keeping the scaling behaviour. Touch targets for the switch, accordion headers, and carousel controls must reach comfortable sizes at 479px even though the poster scaling shrinks them.

## What does not exist

- No pricing tiers, no per-seat pricing, no enterprise plan, and no discount codes; one plan only.
- No real competitor names or logos in the comparison; categories only.
- No team or multi-seat workspace; the product is for one person, with teams stated as not yet available.
- No mobile app today; it appears only as an up-next roadmap item.
- No bot joining client calls; recording happens on the visitor's own computer.
- No blog, changelog page, help centre, or community section on this page.
- No sign-up form on the page itself; buttons lead to placeholder destinations.
- No dark-mode switch; light and dark sections are fixed by the scroll story.

## Build

Build as a static page with componentised sections: navigation, hero with dashboard mockup, statement, frustrations, comparison, six scenes, feature index, testimonials, plan, roadmap, questions, and canvas footer. Mockups are semantic markup with mono data labels and pastel tints, so they stay crisp at the fluid scale. Use the measured easing tokens as custom properties and reuse them everywhere. Scroll scenes may use the measured library stack or the free alternative named above; either way, gate them on reduced motion and ensure final states are the no-script states. The footer video is a labelled placeholder loop with a poster frame, muted and inline, started only when the footer enters view. Fonts load with display swap, variable weights for the grotesque and script, and the mono for data. Amounts are written in words in copy and in the switch logic, and a contact address such as hello@solo-circuit.example for enquiries may appear in the footer, never at the end of a sentence.

## Verify

- Scroll the full page and confirm the navigation inverts over dark sections, the scrollbar thumb tracks progress, the hero word rotates, and each of the six scenes arrives with its number and mockup state animating.
- Confirm the four call-to-action rings pulse at 3800ms with quarter-cycle offsets, and that they disappear under reduced motion along with scrollbar transitions and scroll-scene movement.
- Operate the billing switch and confirm amounts change between twelve per month and ten per month billed as one hundred and twenty yearly, with the 600ms indicator motion.
- Open and close every question and confirm the 600ms row and rotate motion, keyboard focus visibility, and that only the intended panel state changes.
- Check the testimonial counter advances through five entries and loops, the roadmap shows two live and two up-next loops, and the footer video starts only when the footer is in view.
- Resize through 1023px, 767px, and 479px and confirm no horizontal overflow, readable minimum type, stacked scenes, and comfortable touch targets.
- Search the built copy for currency symbols, real brand names, and real people; there must be none outside the fictional Solo Circuit world.
