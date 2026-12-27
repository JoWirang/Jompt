---
title: Framewise — The AI Operating System for General Contractors
sourceUrl: https://www.billdr.ai/
siteType: Tech & SaaS
author: tole
tags: construction-saas, ai-copilots, sticky-hero, workflow-tabs, testimonial-slider
---
# Framewise — The AI Operating System for General Contractors

## Role

You are a senior front-end engineer rebuilding one marketing homepage as a faithful, self-contained replica. It sells an all-in-one operating system for general contractors: leads, quotes, projects, crews, finances, invoicing, and three AI assistants in one workspace. Work from this specification alone. Every brand, person, company, place, price, statistic, and sentence below is fictional; keep structure, proportions, rhythm, and motion, and use the fictional copy as given. Media are labelled placeholder boxes, never real photos, logos, screenshots, or video. Add nothing this specification does not describe.

## Goal

Produce one long, polished, scroll-driven homepage: a dark cinematic sticky hero that scrubs on scroll; a light warm editorial body of product-UI mock panels and plain-spoken headings; auto-advancing seven-step workflow tabs; three tall AI-assistant cards with sticky side nav; a testimonial slider; mobile-app band; three-step onboarding; reviews with statistics; app-download band; accordion FAQ; dense footer. The visitor should grasp, in order: scattered business → connected product → end-to-end workflow → AI assistants → contractor results → easy switching — pushed throughout toward "Try it now" and "Book a demo".

## Rules

- One page only. No routing, no real forms posting anywhere, no authentication, no checkout. Every link is inert or points to an in-page anchor; any email shown uses an `.example` address.
- Fictional content only. Never use a real company, product, person, place, phone number, or price. Assistant names, customer names, project names, and figures in this spec are invented; keep them as written.
- Media are labelled placeholder boxes: a framed box with a short centred label such as `[Jobsite photo]`, `[Product dashboard mock]`, or `[Customer portrait]`. Product-UI panels are built from real HTML/CSS mini-interfaces (rows, chips, tables, charts drawn with divs/SVG), not images.
- No cookie, consent, privacy, or newsletter banner of any kind, even as a decorative element. No exit-intent popup, no chat bubble.
- Colours: use only the seven measured hex values listed in §1 for named palette roles; every other colour is described in words (for example "a clear status green", "a signal red", "a soft sky tint") and approximated from those words.
- Type: a neutral grotesque sans for everything, with a monospace only for tiny eyebrow labels, figures, and file-name chips. Never load a display serif.
- Motion must follow §8A exactly: durations and easings given there are measured; anything marked "not recorded" gets a sensible, subtle implementation and must not be presented as measured. Respect `prefers-reduced-motion` by disabling marquees, scrubs, and auto-advance.
- Keep the page fast and semantic: one `h1`, sections with headings in order, buttons for interactive controls, visible focus states, alt-equivalent labels on placeholder boxes.

# Replica Specification

## §1 Palette and type

The palette is a warm paper light theme cut against one near-black cinematic hero and one saturated indigo brand colour. Measured values, and only these, may be used as hex:

- Brand indigo `#4959e4` — primary buttons, active tab rules, links on hover, chart accents, the AI-assistant highlights.
- Near-black `#030303` — hero background, dark bands, footer-adjacent dark surfaces.
- Warm off-white `#fbfaf8` — the main page background; sections alternate this with pure white cards and a slightly deeper warm tint described in words.
- Primary text charcoal `#353535` — body copy and headings on light ground.
- Slate secondary `#545d6b` — muted paragraphs, captions, table secondary text, inactive nav labels.
- Pale blue-grey border `#e0e3eb` — hairline dividers, card borders, table rules, input outlines.
- Deep navy ink `#191f2f` — dark product-UI panels, the app band, and headings that need more weight than charcoal.

Supporting colours are words only: white; a clear status green (paid/complete/positive); a signal red (overdue/destructive); amber warnings; a soft sky tint for info chips; a muted teal chart series. Never invent hex for these; approximate silently.

Type is one neutral grotesque sans family throughout (humanist, slightly tight), with a monospace for eyebrows, stat labels, and file chips. Headings are medium weight (500), never bold-black, with tight letter-spacing around −0.02em and line-height near 1.1. The hero `h1` is about 3.5rem on desktop, section `h2`s about 3rem, card `h3`s 1.25–1.75rem. Body copy is 1rem/1.5, large lead paragraphs 1.125–1.25rem, small UI text 0.875rem, micro labels 0.75rem uppercase monospace with wide tracking. Buttons are 1rem medium, sentence case. Numbers in product panels are tabular where the font allows.

Layout: a centred container of max-width 75rem with generous side padding; large sections breathe with about 6.25rem of vertical padding; cards use small radii (mostly 6–8px, product panels 12px, pills fully round); hairline borders everywhere instead of heavy shadows, with one soft shadow reserved for floating hero cards and dropdown panels. Card spacing is compact and product-like (0.625–1.25rem); marketing blocks are airy — that "software density vs editorial air" contrast is the signature.

## Header and mega-menu navigation

A slim fixed header sits over the dark hero, transparent at the top, gaining a solid light background, hairline bottom border, and dark text once the visitor scrolls past the hero. Left: a simple wordmark logo placeholder, `[Framewise logo]`, in white over the hero and charcoal after scrolling. Centre/right: four top-level items — Features, AI Workforce, Who We Serve, Pricing — plus Resources; three of them open wide mega-menu dropdown panels on hover/click. Far right: a language selector labelled "English" with a caret, a plain "Login" link, and a solid indigo pill/rounded button "Try it now". On mobile the centre nav collapses behind a two-line burger; the language, login, and primary button remain reachable inside the opened panel, which also repeats support contact lines.

Mega-menus are full-width light panels under the header, organised in labelled columns of small link rows, each row a bold-ish label with a one-line muted description. The Features panel groups links under Sales (CRM pipeline, estimating, cost catalogue and templates, bid requests, client dashboard), Projects (materials selection, bill of materials, change orders, files and documents, construction reports), Finances (invoices, expense management, purchase orders and bills, budget, accounting integration), and Crews (mobile app, scheduling, to-dos, timesheets, daily logs, users and permissions), ending with a "Browse all features" link and a small announcement card: "What we're building next? Framewise raises new funding to power the AI future of construction — Try it out". The AI Workforce panel has three assistant cards (name, one-line promise, "Learn more") plus "All AI features". Who We Serve lists Residential General Contractors, Commercial General Contractors, and Home Builders with one-line descriptions. Resources lists free calculators, spreadsheet templates, free tools, a community link, case studies, support contacts, video tutorials, a blog, guides, and a projects gallery. Keep the density: a real product sitemap, not a trimmed menu. Panels open with a clip-path reveal (see §8A); only one is open at a time; Escape and outside click close them.

## Hero — sticky scrub over a dark jobsite scene

The hero is a tall scroll scene, roughly three viewport heights, with a sticky inner stage pinned for the duration. The stage background is near-black with a full-bleed labelled placeholder `[Jobsite at dusk — crew framing a house]` darkened by a gradient overlay that is heaviest at the bottom-left where the text sits. Content is bottom-anchored, left-aligned, inside the container: first a small pill badge with an indigo "NEW" tag and the text "New mobile feature launch"; then the `h1` "The AI Operating System for General Contractors" in white, two to three lines; then a one-line subhead, "Run your jobs, crews and AI workforce from one system"; then two buttons side by side — solid indigo "Try it now" and an outlined/ghost white "Book a demo". Under the buttons, a small proof line with a row of tiny avatar placeholders and the text "40 hours saved per week with Framewise" (fictional figure). Bottom-right of the stage floats a small frosted-glass video card (translucent dark, backdrop blur, about 14rem wide): a label row "Watch the film — 2 min", a play button disc, and a `[Video thumbnail]` placeholder area. It is a link-shaped card, not an embedded player.

As the visitor scrolls through the tall hero, the background media scales and drifts subtly (a slow scrub, not a jump), the headline block eases upward and fades slightly, and near the end of the scene the whole stage morphs/scales toward the next section's framed scene, handing off into the problem section without a hard cut. The exact scrub curve is specified in §8A; the impression is cinematic and slow, never bouncy. A "Trusted by" logo ticker (next section) sits at the foot of the hero stage or immediately below it, on the dark ground, in muted white.

## Trusted-by logo ticker

Directly under the hero copy, a quiet strip: a small uppercase monospace label "Trusted by" and an infinitely scrolling marquee of fictional contractor wordmarks as text placeholders — for example `[Northbeam Builders]`, `[Cedar & Co. Construction]`, `[Hartline Renovations]`, `[Summit Ridge Homes]`, `[Bluepine Contracting]`, `[Marlowe Build Group]`, `[Ironwood GC]`, `[Fieldstone Homes]` — rendered in muted white/grey, evenly spaced, masked with a fade at both edges. The marquee loops seamlessly by duplicating the list, moves at a constant slow speed (about 60px per second), pauses on hover on devices with a fine pointer, and is static under reduced-motion. No real logos, ever.

## Problem — a business scattered across tools

The first light section opens with a large centred or left-aligned `h2`: "Your construction business is scattered across spreadsheets, PDFs, emails, texts, calls, and disconnected software." A muted follow line: "Too much slipping through the cracks." Around and behind the heading floats a collage of small scattered artifact cards, slightly rotated, like papers on a desk: a spreadsheet chip labelled `estimate-lake-house.xlsx`, a document chip `Invoice_p1_318.pdf`, a plans chip `plans-v4.pdf`, a message bubble "To which job does invoice #318 belong?", a chat bubble "What's the latest update on the Maplewood project?", and another "What actually got done on site today?". These cards drift in with staggered rises as the section enters, and one or two carry small status colours (a red overdue dot, a green check). The section then resolves: the scattered cards settle/fade and a centred statement appears — "With Framewise, no more disconnected tools. Just one connected construction business. From the office to the jobsite." — with a single indigo "Try it now" button beneath. The emotional arc is chaos → calm, and the layout must read that way even with motion disabled: scattered collage first, clean statement second.

## Features — seven-step workflow tabs

Eyebrow label "Features", then the same resolving statement as the section heading: "With Framewise, no more disconnected tools. Just one connected construction business. From the office to the jobsite." Below, a two-column tab system. Left column: a vertical list of seven steps, each a row with a top hairline border, a title at 1.125rem, and — only for the active step — an expanded muted description and a "Learn more" link; a thin indigo progress rule fills across the active row over the auto-advance interval. Right column: a large product-UI panel that cross-fades/slides to match the active step. The seven steps, with fictional copy:

1. **Lead comes in** — "Track every lead and project in one place. New opportunities flow directly into your sales pipeline, ready to be quoted." Panel: a pipeline board with project rows — "Lake House Addition · Dana Whitfield · Riverton", "Office Remodel · Northline Studio · Millbrook", "Kitchen Renovation · Priya Nair · Fairhaven", "Custom Home · Jordan Ellis · Cedar Falls" — each with avatar initials, a value such as $48,200, and a status chip ("To bid", "Quote sent", "In construction").
2. **Quote the lead** — "Build accurate quotes from your own templates and pricing, and send them for approval in minutes." Panel: an estimate table with collapsible category groups ("Site prep", "Framing"), columns Task / Quantity / Material / Labor / Markup / Total, several line items with fictional quantities and prices, group subtotals, and a "Send quote" button.
3. **Win the job** — "Turn approved quotes into signed contracts, with deposits and change orders handled in the same place." Panel: a client-facing quote summary — project title, submitted date, subtotal, taxes, total — with "Accept and sign", "Download", and "Share" actions, plus a signature pad placeholder labelled "Sign and hire contractor".
4. **Run the job** — "Schedule crews, assign tasks and keep every document, photo and message attached to the project." Panel: a project team list (owner, field worker, carpenter, electrician, painter with initial avatars) above a schedule/Gantt list of dated tasks with progress bars at 0% and 100%.
5. **Track expenses** — "Capture receipts, bills and labour against the budget as they happen, so margin never comes as a surprise." Panel: vendor expense rows (fictional suppliers, dates, amounts) and budget-versus-actual bars.
6. **Bill the job** — "Invoice from real progress, chase what is outstanding and get paid without leaving the project." Panel: an invoice card with payment-method choices (card, bank transfer, cash/cheque) and a "Pay invoice" button.
7. **On the field** — "Give crews the daily logs, timesheets and files they need from their phone, on site or off." Panel: a phone-frame mock with today's tasks, a daily-log entry, and a timesheet row.

Tabs auto-advance every six seconds while ≥25% visible, pause off-screen/reduced-motion, restart on manual click, and are keyboard operable. Row height animates; panels fade/rise. On mobile, stack list above panel (or panel under each row), preserving order.

## AI workforce — three assistant showcase cards

Eyebrow "AI copilots", heading "Meet your AI workforce", and a short testimonial line under it: "An intuitive application that's really easy to learn with a minimum of training." — attributed to a fictional owner, "Alex Moreau, Owner, Summit Peak Homes". The layout is a sticky left rail listing three assistants with a dot indicator for the active one, beside a vertical stack of three tall showcase cards (each at least about two-thirds of the viewport height). Clicking a rail item smooth-scrolls to its card; scrolling updates the active rail item via intersection observation. Each card pairs a heading, a paragraph, and a "Learn more" link with a rich animated product-UI scene:

1. **Milo, your AI copilot** — "Milo answers questions about your business, finds information, recommends next steps, automates recurring routines, creates documents, and helps your team stay ahead of every project." Scene: a chat panel with a "Type a message" input, above a cash-flow forecast card: projected payments received, bills paid, expenses, and net cash flow figures (fictional), a six-month bar/line chart of inflows versus outflows with month labels, and a caption explaining the calculation. A "Context to use" checklist shows toggles for project description, meeting notes, conversation, and attachments.
2. **Otto, your AI estimator** — "Otto builds draft estimates using your templates, pricing, and historical projects, helping you quote jobs in a fraction of the time." Scene: a plan-upload panel ("Drag and drop your plans — PDFs or images", "Upload from computer", "Browse existing files", two file rows with sizes), a "Start with AI" button, then a working state listing timed steps — "Gathering context", "Meeting notes", "Project activity", "Past quotes", "Plan analysis — 2 pages · 2 rooms", "Looking things up" — each with a small duration and check, resolving into the estimate table from the features section.
3. **Wren, your AI receptionist** — "Wren answers your business phone, qualifies new leads, books appointments, and keeps your pipeline moving, even after business hours." Scene: a chat transcript — greeting from the fictional firm, visitor reply "I want to renovate my home", follow-up asking location, answer naming a fictional neighbourhood, then a row of selectable chips: Kitchen, Bathroom, Basement, Full floor, Roofing, Addition, Exterior, Structural, Not sure yet — above a "Type a message" input.

Assistant scenes animate in sequence on entry (bubbles rise, bars grow, ticks pop, caret blinks) — subtle and finite; only caret/shimmer loop.

## Results — testimonial slider

Eyebrow "Testimonials", heading "How we help GCs win". A slider of customer story cards, each with: a bold outcome headline, a quote, the person's name and role/company (all fictional), a "Read their story" link, and a "Watch Video" affordance with a `[Customer portrait]` placeholder. Outcome headlines in the spirit of: "1 hub for every build", "4× business growth in about 2.5 years", "3 platforms down to 1", "Kitchen quotes in 30 minutes", "Weekends back for the family", "2× project capacity", "4 → 3 office seats, same workload", "2+ hours saved every day", "2× faster client billing", "7× revenue growth", "50 hours saved per week", "2.5× revenue growth", "2–3 hours saved per evening". Quotes are one or two plain-spoken sentences about consolidation, ease of learning, family time, and speed of quoting — write fresh fictional quotes in that register; do not copy any real customer's words. The slider shows one large card (or a peek of the next) with previous/next arrow buttons and round dot navigation; it does not auto-play aggressively — if it advances on its own, it pauses on hover, focus, and interaction. Cards slide horizontally with a smooth ease; arrows disable or wrap consistently.

## Mobile app — built for the way you build

Eyebrow "Mobile app", heading "Built for the way you build" (this heading treatment appears twice in the live page's structure, as a repeated band; in the replica, use it once as this section's heading and let the later app band carry its own line). A row or grid of four capability items with small icon placeholders: "Capture AI-powered daily logs", "Track crew timesheets", "Assign tasks and share schedules with your crew", "Access files from anywhere", plus a fifth, "Ask Milo AI to create invoices, change orders and more". Beside or below them, two or three phone-frame placeholder mocks labelled `[Mobile app — daily log]`, `[Mobile app — schedule]`, `[Mobile app — invoice]`, slightly overlapping or fanned, rising in on scroll. Underneath, two app-store badge placeholders side by side, labelled `[Download on the app store]` and `[Get it on the play store]` — generic badges, no real store artwork or names rendered as logos.

## Onboarding — switching has never been easier

Heading "Switching has never been easier." Lead: "Moving from spreadsheets or another construction software? We'll help you make the switch." Three step cards in a row, each with a number or icon, a title, a paragraph, a "Learn more" link, and a small UI scene:

1. **Book an onboarding meeting** — "Create your workspace in seconds, book a demo with our sales team or directly activate your subscription. Then schedule a free onboarding session with our Customer Success team." Scene: a booking card with a fictional host name, an `.example` email, a "60 mins" duration chip, a date, a "Book a meeting" button, and a checklist (connect accounting, configure your business, review the mobile app, train, schedule weekly touch points). A sub-block: "See Framewise in action — a quick conversation to understand how you run your business, where things get stuck, and how Framewise can help streamline it all."
2. **Import your data** — "Import your customers, projects, contacts, documents, price lists and brand identity so you can pick up where you left off. We created several widgets to accelerate import and export of your data to speed things up." Scene: a list of importable items — estimate templates, chart of accounts, schedule templates, customers list, subcontractors and suppliers list — each with an import/check state.
3. **Start building** — "Start managing jobs, sending estimates, scheduling crews, and invoicing customers from day one. Our Customer Success team is with you every step of the way to ensure your team gets the most out of Framewise." Scene: a small activity feed — fictional project names, relative times ("1h", "2h"), message previews, and status chips ("Quote sent", "In construction") with count badges.

Above the cards, three anchor chips repeat the step names ("Book a meeting", "Import Your Data", "Start Building") and smooth-scroll to each card.

## Reviews and headline statistics

Eyebrow "Testimonials", heading "Our customer reviews". A grid or masonry of review cards: a bold one-line summary in quotes, a short paragraph on the featured card, and name/role/company attributions, all fictional. The featured review reads in the spirit of: "Framewise has genuinely been a game changer for me" followed by a paragraph contrasting clunky old software with smooth onboarding, a professional interface, polished quotes and documents, and ease of learning. Smaller cards carry one-line summaries such as "So much more simple and user friendly", "Using the platform is simple and easy", "Helping taking our business to the next level", and "It does everything we need it to do". Below the grid, a statistics row of three large figures with mono labels: "100,000+ Quotes sent", "$2B+ Worth of projects" (keep the fictional scale, or scale down consistently), and "1,000+ Customers". Figures count up once when scrolled into view if implemented; the final values must be present in the DOM for reduced-motion and no-JS.

## App call-to-action band

A dark navy/near-black rounded band inside the container: heading "Your construction business, in your pocket. Get the Framewise app today." with the line "Your office goes wherever you build!", the two generic app-store badge placeholders again, and a phone-frame placeholder `[Mobile app — home]` cropped by the band's edge. This is the last conversion push before the FAQ; keep it compact, not a second hero.

## FAQ — still have questions

Eyebrow "FAQs", heading "Still have questions?" with a side line "Have questions? Talk to our team — we're here to help you get the most out of Framewise." and a "Contact us" link. An accordion of five questions, first open by default, one open at a time, with a plus/chevron that rotates:

1. "Is Framewise built for my type of construction business?" — Yes: residential and commercial general contractors, home builders, and specialty contractors; small teams of 1–30 and growing firms of 30–100; not adapted for high-rises, airports, or industrial projects.
2. "Can my entire team use Framewise?" — Owners, project managers, estimators, office staff, field crews, subcontractors, and clients through dedicated portals, all in one system.
3. "Does Framewise integrate with my accounting software?" — Yes: invoices, expenses, purchase orders, bills, payments, and customers sync both ways so nothing is entered twice; operations work in Framewise, the accountant keeps their ledger.
4. "Can I try Framewise before committing?" — Book a personalised demo, or start a subscription and schedule a free onboarding session.
5. "Can I import my data from spreadsheets or another software?" — Import tools for customers, contacts, projects, price lists, and templates, with Customer Success guidance.

Answers are two to four sentences of fictional copy in that shape. Accordion height animates smoothly; content is present and readable with JS disabled (all open or first open via native details semantics is acceptable if styling matches).

## Footer

A light footer with a hairline top border. Top area: the wordmark placeholder, the line "Manage every project, crew, and dollar from one connected platform.", contact rows with fictional phone placeholders for two countries (for example "+1 (555) 010-2840" and "+1 (555) 010-7315" — clearly fictional 555 numbers), a "Send an Email" link to `hello@framewise.example`, a "Schedule a demo" link, and a "Get a Website" link. Link columns: Product (Pricing, Sales, Project, Finances, Crew, and several comparison-style links such as "Framewise vs LegacyBuild", "Framewise vs JobBoard Pro", "Alternatives to EnterpriseGC", "Framewise vs PhotoLog", "Framewise vs Spreadsheets"), Resources (timesheet/punchlist/schedule/estimate templates, how to build estimates, how to pitch homeowners, video tutorials), Legal (terms of service, cookie policy, privacy policy — plain text links only, no banner), and Company (about us, careers). Bottom row: "© Framewise. All rights reserved.", the two app-store badge placeholders once more, and small social icon placeholders. Footer type is small (0.875rem), muted, with charcoal hover states.

## §8A Motion Table

Evidence hierarchy used here: CDP rendered capture first, then measured CSS from the homepage and its own linked stylesheet, then JavaScript literals in the homepage's own scripts, then live impression. Anything not observed by one of those routes is marked "not recorded" and must be implemented subtly without claiming a measured value. Rendered capture confirmed the motion below on both viewports (desktop page height about 18,247px, mobile about 18,830px): hundreds of genuine started animations per viewport after excluding loader spinner/shimmer artifacts, including the logo ticker loop (about 65.2s desktop, 59.3s mobile, linear infinite), the 6000ms linear tab-progress custom property, 340ms clip-path menu reveals (90ms stagger delay on desktop), 400ms tab-row height, 420ms message entrances, 340ms ticks, 720ms chart bars with 130ms stagger steps, 900ms card drops with 200ms stagger steps, and dominant 500ms opacity / 340–550ms transform scroll reveals.

| Motion | Trigger | Timing | Evidence |
|---|---|---|---|
| Hero background scrub (scale/drift of media inside sticky stage) | Scroll through ~300vh hero | Scroll-linked; smoothing factor 0.12 lerp, scene fractions 0.42→0.62, trigger 0.97, scrub 0.95 (unitless script constants) | JS literal |
| Hero-to-problem morph (scene scales 1.2× and translates into next section frame) | End of hero scroll | 400ms, cubic ease-in-out (script easing function) | JS literal |
| Hero headline/badge entrance wipe | Page load | 600ms, cubic-bezier(.27,0,.51,1), 100ms delay, fill both | Measured CSS (inline) |
| Logo ticker marquee | Continuous | Linear infinite; speed 60px/s, duration = half-track width ÷ 60, in seconds; rendered loop about 65.2s desktop / 59.3s mobile; pauses on fine-pointer hover | CDP rendered + JS literal |
| Mega-menu panel reveal | Hover/click nav item | Clip-path 340ms cubic-bezier(.22,1,.36,1), 90ms stagger delay on some panels; panel-in keyframes 240ms same easing | CDP rendered + measured CSS |
| Nav link / caret transitions | Hover, menu open | Transform/color 200–240ms ease / cubic-bezier(.22,1,.36,1) | Measured CSS (inline) |
| Language menu entrance | Click language selector | 180ms cubic-bezier(.22,1,.36,1) | Measured CSS (inline) |
| Buttons (background, border, shadow) | Hover/focus | 200ms cubic-bezier curve (all properties); some 100ms color/background variants | Measured CSS |
| Scattered problem cards rise in | Section enters viewport | Card-rise 600ms cubic-bezier(.22,.61,.36,1); card-drop 900ms cubic-bezier(.2,.85,.3,1) forwards, 200ms stagger steps; member-in 500ms same easing with per-item delay | CDP rendered + measured CSS |
| Feature tab row expand/collapse | Tab activation / auto-advance | Height + background 400ms cubic-bezier(.4,0,.2,1) | CDP rendered + measured CSS |
| Feature tab progress rule fill | Tab becomes active, section ≥25% visible | Width 0→100% over 6000ms linear, then advance; restarts 20ms after manual click | CDP rendered + JS literal |
| Feature panel swap | Tab change | Opacity 500ms cubic-bezier(.22,.61,.36,1) (dominant fade pattern) | CDP rendered |
| Copilot rail active-dot/label change | Scroll (intersection, −20%/−35% root margins) or rail click smooth-scroll | Smooth scroll; label/dot transition not recorded | JS literal; timing not recorded |
| Copilot chat/message entrance | Card enters | Message-in 420ms cubic-bezier(.22,1,.36,1); caret blink 900ms steps(1,end) infinite | CDP rendered + measured CSS |
| Copilot chart bars / draw-in | Card enters | Bars 720ms with 130ms stagger steps (0/130/260/390ms delays) | CDP rendered |
| Estimator working steps / shimmer | Scene plays on entry | Shimmer 1350ms ease-in-out infinite; tick 340ms cubic-bezier(.22,1,.36,1); spin 1000ms linear infinite (loader only, excluded as artifact) | CDP rendered + measured CSS |
| Quote/signature scene entrance | Panel active | Quote-in 600ms cubic-bezier(.22,.61,.36,1); pen-draw linear with variable duration/delay | Measured CSS (inline) |
| Gantt/schedule bars entrance | Panel active | 650ms cubic-bezier(.22,.61,.36,1) | Measured CSS (inline) |
| Testimonial slider slide | Arrow/dot/auto-advance | Not recorded — implement ~500ms ease-out slide | Not recorded |
| Scroll-reveal fades (generic sections) | Element enters viewport | Opacity 500ms / transform 340–550ms; easings cubic-bezier(.16,.84,.44,1), (.22,1,.36,1), overshoot (.34,1.4,.64,1) / (.34,1.56,.64,1) on small elements | CDP rendered |
| FAQ accordion open/close | Click question | Height 320ms, opacity/transform 400ms, cubic-bezier(.22,.61,.36,1) pattern | Measured CSS (inline) |
| Header background switch after hero | Scroll past hero | Background/color 200–250ms ease | CDP rendered + measured CSS |
| Stat count-up | Stats enter viewport | Not recorded — implement once-only ~1200ms ease-out, final values in DOM | Not recorded |
| Spinner (generic loading) | Loading states only | 800ms linear infinite rotation | Measured CSS |

No motion on this page is bouncy at large scale; overshoot easings appear only on small chips/dots. Everything else is a soft ease-out family: cubic-bezier(.22,.61,.36,1), cubic-bezier(.22,1,.36,1), and cubic-bezier(.16,.84,.44,1) dominate.

## Responsive

Breakpoints (measured): desktop from 1440px (1920px refinements), tablet ≤991px, mobile ≤767px, small phones ≤479px. Container side padding shrinks from ~2.5rem to 1.25rem. At tablet width, the mega-menu nav collapses to the burger panel, the features tabs stack (list above panel), the copilot sticky rail becomes a horizontal chip row above the cards, onboarding cards go one-per-row or two-plus-one, and the footer columns wrap two-up. The hero `h1` steps down from 3.5rem toward about 2.25rem on phones, section headings from 3rem toward 2rem, and the floating video card moves below the hero buttons full-width or hides its thumbnail area — it must never overlap the headline. The tall sticky hero shortens on mobile (the scrub still works, over a shorter scroll distance), scattered problem cards reduce in count/rotation so nothing overflows horizontally, product tables scroll horizontally inside their panels rather than breaking the page, phone mocks shrink and centre, and the app band stacks text above the cropped phone. Touch targets stay at least 44px; the ticker keeps moving but its logos sit closer together; hover-only pauses and reveals must not gate any content on touch devices. Test at 1440×900, 991px, 767px, 479px, and 390×844 with no horizontal scroll at any width.

## What does not exist

No pricing table (Pricing is only a nav link), blog, case-study pages, login/signup forms, or checkout. No real video player, map, live chat, cookie/consent banner, newsletter popup, exit modal, dark-mode toggle, or search. No accounts or data behind the panels — all static fictional mocks. No second language version; the selector is inert (English/French/Spanish). No footer newsletter field. If not described above, do not invent it.

## Build

Build one self-contained page (single HTML file with embedded CSS/JS ideal). Semantic landmarks: header/nav, main with one section per block in live order, footer. Implement the sticky hero with a tall wrapper and `position: sticky` stage; drive the scrub with a scroll listener plus `requestAnimationFrame` lerp (factor 0.12) rather than scroll-jacking, and hand off to the problem section with the 400ms morph approximation. Build the ticker by duplicating the list in JS and animating translateX to −50% linearly at 60px/s. Features tabs: buttons with `aria-selected`, panels with `role="tabpanel"`, a 6000ms timer gated by an IntersectionObserver at 0.25 threshold, progress rule via width transition, pause on hover/focus/reduced-motion. Copilot rail: sticky positioning, click-to-smooth-scroll offset by a quarter viewport, IntersectionObserver with −20%/−35% root margins to set the active item. Slider: transform-based track, arrows and dots, keyboard support, no aggressive autoplay. FAQ: buttons toggling regions with animated height, one open at a time. Product panels are hand-built HTML/CSS mini-UIs with the fictional data given; charts are divs/SVG. All placeholder media are labelled boxes with dashed or hairline borders and centred mono labels. No external assets, fonts, or libraries are required; if a font is loaded, it must degrade to system sans. Keep total JS modest and dependency-free.

## Verify

Check: (1) JS disabled — all copy, panels, FAQ answers, final statistics visible, hero readable; (2) JS enabled — hero scrub/handoff, seamless ticker with hover pause, mega-menus one-at-a-time closing on Escape/outside click, tabs auto-advancing six-secondly only while visible, copilot rail tracking/scrolling, slider by mouse and keyboard, FAQ one-open; (3) §8A timings and reduced-motion behaviour; (4) layout at 1440×900, 991/767/479px, 390×844, no horizontal overflow or hero-card overlap; (5) only the seven §1 hex values in code; (6) all names/places/prices/statistics fictional, emails `.example`, no real brand/logo/asset; (7) nothing from "What does not exist"; (8) one `h1`, logical outline, real buttons/links, visible focus, labelled placeholders.
