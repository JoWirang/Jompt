---
title: Windstring Studio
sourceUrl: https://www.beboldr-studios.com/
siteType: Agency & Studio
author: tole
tags: web-design-studio, portfolio, pixel-art, kite, founder-led
---

# Windstring Studio

## Role

You are a front-end builder recreating one immersive, single-page website for a fictional founder-led web design studio. The whole experience lives inside one fixed viewport: a pixel-art rooftop scene fills the screen, a compact headline block sits over it, and nine full-screen "views" — Home, Services, Work, Industries, Investment calculator, Website review, For agencies, About, and Contact — swap in place over changing illustrated scenes instead of loading new pages. A bottom-centre dock and a full-screen curtain menu move between views. Content scrolls inside each view while scene, header, and dock stay put.

Build one self-contained page. Do not build a real multi-page site, a working review engine, a booking backend, or a shop. Forms, the calculator, and case-study sheets are interactive front-end only: they validate, estimate, and open/close locally, and nothing is sent anywhere.

## Goal

A visitor should feel, within one screen, that this is a one-person studio that designs and hand-builds brand-led websites, stores, and platforms, and that the site itself is the proof: playful pixel scenery, a kite on a string as the running metaphor, honest fixed pricing from $1,000, live-feeling portfolio pieces, and two always-visible next steps — "Book a call" and "Ask Vela", a free website review. Each view answers one buying question: what is built, what it costs, what the work looks like, industry fit, payback, white-label terms, who the founder is, and how to start. Tone: plain-spoken, never salesy; numbers and exclusions up front.

## Rules

- Use only the fictional brand, people, client names, prices, and copy in this specification. The studio is Windstring Studio, the founder is Mara Venn, and the review assistant is Vela. Do not reuse any real studio, founder, client, or product name.
- All scenery and portfolio imagery are labelled placeholder panels or simple inline pixel-style illustrations you draw with CSS/SVG blocks: for example "Pixel scene: rooftop at dusk, kite string rising past water tanks". Never hotlink stock imagery and never leave an unlabelled empty box.
- Contact details use reserved example addresses only, for example hello@windstring.example and https://windstring.example/contact. Any phone number shown is fictional: 000-0000-0000.
- No cookie banner, consent bar, age gate, newsletter pop-up, chat widget, or app-install prompt anywhere. A short preloader is part of the design (see §2), but it must dismiss itself and never block content if assets are slow.
- Sound is off by default and only ever starts from an explicit toggle press. Nothing autoplays audio.
- Motion follows the measured table in §8A. Where a duration is not listed there, do not invent one; use an instant state change or the nearest listed pattern, kept subtle.
- Respect reduced-motion preferences and the in-page accessibility options: looping decorative animation stops, view swaps and reveals become instant or simple fades, and the scene becomes a still image.
- Everything is keyboard usable: dock, menu, tabs, accordions, calculator controls, sheets, and forms are real buttons, links, and inputs with visible focus, Escape closes overlays, and focus returns to the control that opened them.

# Replica Specification

## §1 Palette and type

The palette is warm paper, ink, and kite-orange over dusk-toned pixel scenery, measured from the reference and limited to seven values in this build:

- Ink `#211d18` — primary text, dark view grounds, outlines, footer surfaces.
- Cream `#f5ead6` — light text on dark scenes, light panel surfaces, button text on ink.
- Kite orange `#f0582a` — primary call to action, active states, the kite, small signal dots.
- Sand `#d9cdbb` — the page ground behind scenes and the light theme's outer frame.
- Amber `#ffc46b` — accents on dark views: eyebrows, prices, hover glows, highlights.
- Pale parchment `#efe6d2` — secondary light surfaces, chips, and hairline fills on light views.
- Warm grey-brown `#4a4237` — secondary text and muted labels on light grounds.

Other warm oranges and near-blacks appear in scenery; describe them in words and reuse the seven values. Dark views: cream text, amber accents. Light views: ink text, orange accents. Never put small cream text on orange. A dark theme swaps the frame: the sand ground becomes near-black, ink text becomes parchment, and the wordmark inverts with a slight warm tint. Theme and accessibility choices persist locally.

Type has three voices. Display: a chunky pixel/blocky monospace-style face, semibold, uppercase for the hero headline, tight line-height around 1.07, balanced wrapping; hero size clamps roughly 20–38px on desktop and up to about 30px on phones, deliberately smaller than a typical agency hero because the scene carries the drama. Interface/body: a clean monospace for navigation, labels, buttons, prices, and most short copy, typically 10.5–13px — the small mono labelling is a signature, so resist enlarging it into ordinary body text. Long-form: a humanist sans for FAQ answers, testimonials, and policy-length text at roughly 15–18px and line-height near 1.6. Eyebrows are tiny mono uppercase with a small square pixel glyph before them. Numerals in prices, counters, and step numbers use the pixel display voice.

Layout rhythm: the viewport never scrolls as a page on desktop. A fixed header spans the top with 3.4vw side padding; the hero block is fixed at left 3.4vw, top about 17vh, width min(31vw, 500px). Each view is an absolutely positioned full-screen layer; inside it, a scrolling content column sits to the right of the hero on wide screens and full-width below it on narrow ones. Content blocks are separated by hairlines, padded about 30px top and 34px bottom, and reveal in a staggered rise. Corner radius is small and consistent — 5px on cards, chips, buttons, and panels; circles only for dots, avatars, and the dock's round buttons. Borders are 1px hairlines in translucent cream or ink depending on the view's tone.

## §2 The shell — preloader, header, dock, curtain menu, sheets

Preloader: on first load a full-screen overlay shows a pixel scene strip, a small pixel mark, a percentage counter in the display face, a thin progress bar that fills in orange, the studio name with a rotating status word such as "Waking up…", and a "Sound: on/off" toggle. It fades out once the scene is ready or after a short cap, whichever comes first, and a "Replay intro" item in the menu can run it again. It is a status region for assistive technology, not a gate: content is in the DOM underneath from the start.

Header: fixed, transparent, pointer-events only on its controls. Left: the wordmark — a small animated pixel canvas mark beside the studio name set as an image-like lockup. Right: a row of small square icon buttons with hairline separators: accessibility options (opens a sheet), theme toggle (sun/moon pixel glyphs, aria-pressed), sound toggle (speaker glyph with waves or a cross), and a "Book a call" phone icon that opens the booking sheet. Tooltips name each icon on hover. On phones the header compresses at 5vw padding.

Dock: a fixed pill centred at the bottom (18px from the edge) holding the view switcher — small labelled buttons for the main views with a pixel glyph each, the active one filled orange — plus a "Menu" button. On narrow screens it moves to the bottom-right as a compact round button. The dock is always visible above scenes and panels, below sheets.

Curtain menu: pressing Menu pulls a full-screen curtain down: a dark ink ground, a "Press to pull the curtain" hint with a cord graphic that sways gently, then the menu itself — left column lists seven industries with numbers and one-line descriptors plus "All industries"; right column lists seven destinations numbered 01–07 with descriptors ("Home — The studio", "Services — What we build", "Work — Case studies", "Industries — Web design by niche", "Vela — Website strategy review", "About — Founder-led", "Contact — Book a call"). Below: the example email, "Replay intro", and small links Blog, Privacy Policy, Cookies, Terms of Use, Accessibility, which open long-form sheets rather than pages. Choosing a destination closes the curtain and swaps the view. Copyright: "© 2026 Windstring Studio".

Sheets: booking, case-study, accessibility, and policy content open as modal sheets over a blurred dark scrim. The booking sheet is titled "Tell us about the project." with fields Name, Email, Phone / messaging app (optional), Current website (optional), Budget (radio chips: $1,000–$2,500, $2,500–$5,000, $5,000–$10,000, $10,000+, Not sure yet), "What do you need?" textarea, a playful human check (drag an orange dot into a glowing ring, with a "answer a quick sum instead" fallback), a consent checkbox "I agree to Windstring Studio contacting me about this request.", a Send button, and "Skip the form — message us instead". Submitting shows a local thank-you state only. The accessibility sheet offers toggles: Reduce motion, Larger text, Higher contrast, Underline links, a note that the site aims for WCAG 2.2 AA, and a contact line. Policy sheets hold generic fictional privacy/terms text in the humanist sans.

## §3 Home view — scene, hero, client string, signboards

The home scene is a pixel-art rooftop at dusk: water tanks, antennas, laundry lines, and a bright orange kite climbing on a long string that visually connects to the headline. A subtle canvas effects layer adds drifting particles or stars; decorative, aria-hidden, still under reduced motion. The fixed hero reads: headline "Websites that catch the wind."; subline "Brand-led sites for firms, brands and tech companies, designed and hand-built by one person, string to sky."; two buttons — primary orange "Book a call" with a blinking LED dot and pixel arrow, ghost "Ask Vela". Under the buttons, a caption "On our string" introduces a row of small fictional client logo marks that gently marquee or crossfade.

In the scene's lower half stand three signboards on poles, like rooftop hoardings. Each board shows a portfolio screenshot placeholder, a tag with project name and sector, and opens that case-study sheet when pressed. The boards rotate through the portfolio automatically every few seconds with a flip, pausing on hover or focus, tags updating with the project. Keep boards slightly perspective-tilted with drop shadows, planted in the scene.

Switching away from Home swaps the headline block's text to that view's own title, subline, and calls to action, so the fixed hero acts as a persistent left rail on desktop. On phones the hero centres at the top, full width, and view content scrolls beneath it.

## §4 Services view — four kinds of work, process, pricing, questions

Scene: a lighter, workshop-like pixel backdrop; light tone. Hero rail: "Websites, stores and platforms — built new or rebuilt." subline "Four kinds of work, each planned mobile-first, measured for speed and written to turn visits into calls." buttons "Book a call" / "See the work".

First block: eyebrow "What we build", heading "Four things, built properly." A tab bar (Websites, Stores, Experiences, Platforms) switches four panels; each has a small pixel icon, title, paragraph, three tag chips, and a "Built like this" row naming two or three fictional examples. Content: "Websites & redesigns — Company, practice and personal-brand sites. We keep the pages that already rank, rebuild the ones that don't, and hand over a site your team can edit." chips New builds / Redesigns / Landing pages. "Online stores — A hosted storefront or a custom checkout, connected to your payment gateway, shipping rules and tax invoices, so orders run without a developer." chips Hosted storefront / Custom checkout / Self-managed. "Interactive brand experiences — Scroll stories, WebGL and motion for launches people should remember. Still quick to load on a mid-range phone." chips Motion / Scroll stories / WebGL. "Custom software & platforms — Member logins, dashboards, booking and content systems, and moves off old software without losing data." chips Logins / Dashboards / Booking / Migrations. A decorative shelf illustration with four objects (easel, market stall, spotlight, server) mirrors the tabs and highlights the active one.

Second block: eyebrow "How a project runs", heading "Five steps. No surprises." Five numbered steps with icons: Brief ("A 30-minute call about the business, who it serves and what the site has to do."), Scope & agreement ("A written scope, agreement, NDA and invoice before design starts."), Design ("Key pages designed in your brand and reviewed with you on a call."), Build & test ("Built and checked on real phones and browsers, with speed and accessibility measured."), Launch & care ("We launch together, then keep the site updated and backed up if you want us to.").

Third block: eyebrow "How pricing works", heading "A fixed quote before any work starts." Three pricing cards: Websites from $1,000 (custom design and build, an editor your team can use, tuned for phones and speed, basic SEO, forms and privacy pages, 30 days of support; not included: copywriting, photography, logo, domain and hosting, paid plugins); Online stores from $2,000 (everything in Websites, all products set up, payments/shipping/taxes connected, 30 days of support; not included: product photos and app subscriptions); Signature, concept-led, from $3,500, highlighted with a spinning badge (several concept directions, one brand idea through every page, custom motion, 60 days of support; not included: 3D and video production). Under the cards: revision rounds are not counted — "We just stop when the site is right, or when round nine asks for a spaceship. Spaceships are a new project, and we'll happily quote one." — and one price worldwide, platforms and care plans quoted after a short audit. A "Book a call" button closes the block.

Fourth block: FAQ accordion, eyebrow "Questions", heading "Website redesign questions", six numbered items: redesign cost (priced like new, from $1,000), redesign steps, rankings safety, redesign versus rebuild, revision rounds, timeline (usually four to six weeks). Answers two to four plain sentences in the humanist sans; only one open at a time.

## §5 Work view — portfolio carousel, kind words, under-NDA

Scene: dark desk/studio pixel backdrop; dark tone, cream text, amber accents. Hero rail: "Work you can click on and check." subline "Brands and websites designed and built in our studio. Client work under NDA is shown on a call." buttons "Book a call" / "Free website check".

First block: eyebrow "Selected work", heading "Original brands and websites, live to try." A large carousel with previous/next arrows and a counter; each slide is a wide screenshot placeholder with numbered index (01, 02, …), project name in the display face, sector line, and "View case →" opening the case sheet; some slides carry "In depth" or "Film" chips. Include at least twelve fictional projects: Northbeam Security (Cybersecurity · SaaS), Plainfield Trust (Finance), Velvet Hour (Fashion · D2C store), Crumb & Co (Food & Drink · D2C), Harborline Advisory (Consulting), Fernway Legal (Legal), Stonebridge Capital (Finance), Loom & Lark (Fashion & Heritage Textiles), Sugarbox Republic (Food & Gifting · E-commerce), Peakform Supplements (Supplements & Wellness), Quietline Care (Intimate Care · D2C), Glowlab (Skincare & Beauty E-commerce). Drag/swipe moves it; keyboard arrows work when focused. The case sheet shows the placeholder large, sector, a short fictional story of the idea, deliverables chips, "Book a call", "Next case →", and close.

Second block: eyebrow "Sectors — Professional services · Premium brands · Technology", heading "Kind words — From people we've built for." with a "Read them in full" link. Three short testimonials; two deliberately anonymous ("Name withheld under NDA") for a finance firm and a hospital, reinforcing the honesty theme. One or two sentences each.

Third block: eyebrow "Under NDA", heading "Work we can only show on a call." Four rows — sector title, one-line description, "Let's hop on a call" link: a legal education platform, an international market-entry consultancy, a leadership consultancy across seven countries, a wellbeing coaching practice.

Fourth block: FAQ, eyebrow "About this work", heading "Questions about the portfolio", three items: whether these are all client websites (no — many are original studio brands built as working sites, and the page says so), why build original brands (client work is white-label or under NDA), and whether work in the visitor's industry can be seen (yes, on a call).

## §6 Industries view and investment calculator

Industries scene: a pixel lift/elevator shaft; dark tone. Hero rail: "Websites built for your industry." subline "Coaches, clinics, firms and brands — each with its own playbook for trust and enquiries." buttons "Book a call" / "See the work". Centrepiece: a lift panel, "Floor 1 — Professional services", with suite rows (Suite 101 Healthcare, 102 Real estate, 103 Finance & wealth, 104 Law firms, 105 Corporate), then further floors for E-commerce & D2C, Coaches, Creators, Lead magnets, AI & SaaS, Web3 & crypto, and CRO pages, each row a button with a chevron. Below, three big words — Firms / Brands / Tech — with descriptors Professional services / Premium brands / Technology, then eyebrow "Industries", heading "Pick your industry.", and a numbered list of thirteen industries with one-line descriptors and arrows: Healthcare & Wellness, E-commerce & D2C, Real Estate & Construction, Finance & Wealth, Law Firms, Corporate & Businesses, AI & SaaS, Coaches, Creators & Influencers, Web3 & Crypto, PR & Media, Lead Magnet Landing Pages, CRO Landing Pages. Rows are visual links; pressing one may open a small sheet summarising that industry's playbook in two sentences, or mark the row active — do not build thirteen pages.

Calculator view: light tone, market-stall pixel scene. Hero rail: "What would this investment look like?" subline about buying enquiries, not pages; buttons "Plan it with us" / "Message us". Three-step estimator. Step 1 "What are you investing in?" — three selectable cards: "A website that earns trust" from $1,000; "A store that sells while you sleep" from $2,000; "A brand people remember" from $3,500. Step 2 "Want us to carry more of it?" — five toggle add-ons with witty one-liners: write the words, logo, online booking, multilingual, after-launch care from $100/month. Step 3 "What is one new client worth to you?" — numeric input in USD. A sticky summary shows "Your investment" with a live total in the display face, a payback line ("about N new clients to earn it back", simple division, labelled an estimate), and "Plan it with us" opening the booking sheet. Underneath: "Always part of it, no extra charge" and "Never hidden inside it" lists, and a disclaimer that this is an honest estimate, not a quote, final figure fixed in writing after a 30-minute call. A five-item FAQ ("Website cost, answered plainly") follows.

## §7 Review assistant view and agencies view

Review view: dark market scene. Hero rail: "Meet Vela — an honest second opinion on your website." subline explaining Vela opens the visitor's site on phone and computer and reports what works and what could bring more business; buttons "Book a call" / "See the work". Main block: eyebrow "Vela · Website strategy review", heading "Type your address. Vela does the rest." Form: Your website address, Email for the report, Phone (optional), the drag-the-dot human check with sum fallback, a required consent checkbox about storing details for 12 months to prepare the report and not using them for marketing, an optional monthly-tips checkbox, and "Ask Vela" submit. Helper text: "Takes 2–3 minutes · emailed to you even if you leave the site" and "Skip the form — message us instead". Submitting swaps to a waiting state: "Vela is on it — this takes about 2–3 minutes…" with a small animated pixel character thinking, and links "See the work meanwhile", "What we do", "About Vela". Nothing is fetched or sent. A three-item FAQ follows (is it really free, what does it check, how long it takes).

Agencies view: light tone. Hero rail: "White-label web builds for agencies." subline "Your name on the work, an NDA from day one and a fixed fee to you." buttons "Book a call" / "See the work". Block: eyebrow "For agencies · white-label", heading "Your brand on the work. Ours stays out of sight." Four benefit rows: Your brand, always; NDA as standard; Fixed fee to you; One point of contact. Then a six-item FAQ on white-label pricing, platforms, joining client calls under the agency's name, confidentiality, and timelines.

## §8 About view, contact view, and footer

About scene: light studio pixel backdrop. Hero rail: "A founder-led studio. 500+ websites since 2019." subline "Every project is led personally by Mara — on a written agreement, an NDA and a proper invoice." buttons "Book a call" / "Contact". Blocks: (1) eyebrow "About the studio", heading "Founder-led. Every project, personally.", a paragraph, link "Mara's personal portfolio ↗" to an example address, stat grid: Since 2019 · Websites 500+ · Studio registered 2024 · Every project: Agreement · NDA · Invoice. (2) Eyebrow "How we think", heading "We explore wide, then commit.", four numbered principles: many ideas one keeper; ideas from the brand itself; built, not just drawn; the founder does the work. (3) A blog teaser card: article title, date, read time, "Read the blog →". (4) Eyebrow "Proof, not promises", heading "Six brands. Six different ideas." — six cards, each sector, fictional brand, the one idea behind it (a leaf's veins become the grid; sell the making, not the product; a gift box opens as you scroll; and so on), "See it live ↗" as a visual link. (5) Five-step process in compact form: Listen, Explore, Commit, Build, Launch & care, plus a line for agencies. (6) Eyebrow "Our story", heading "From confusion to clarity. Then a studio." — five-chapter timeline (searching after a degree; a family crisis, handled briefly and warmly; finding web design; years in agencies; founding the studio in 2024) and a company line with a fictional registration number. (7) FAQ "Questions to ask any web design studio", five items.

Contact view: light scene. Hero rail: "Let's talk about your website." subline "Book a call, message us, or send a short brief. We reply within one working day." buttons "Book a call" / "Free website check". Main block: eyebrow "Start here", heading "Book a 30-minute call.", the booking form inline (name, email, phone, current website, budget chips, needs, human check, consent, Send, message-us alternative), then a nine-item FAQ covering cost, NDA and contract, redesigns, self-editing, who you work with, agencies, process, timeline, and revision rounds. Footer strip inside contact view and menu: studio legal name line, "Every project runs on a written agreement, an NDA and a proper invoice.", example email, policy/accessibility sheet links. No separate footer page; dock and menu are the persistent chrome.

## §8A Motion Table

Trust order: live capture first, then stylesheet values, then script literals. Anything not observed is "not recorded" and must not be invented. Loader, spinner, and consent artefacts are excluded. Pixel-stepped easing (steps()) is a signature: many small animations advance in visible frames rather than smoothly.

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| View switch | Whole view layer | Crossfade in, previous layer fades and hides | 450ms fade; visibility flips after 450ms |
| View switch | Content blocks | Rise 14px and fade in, staggered by block | 700ms opacity, 800ms transform, delays 0 / 120 / 240ms |
| Curtain menu open | Curtain and slats | Slats drop in sequence, hem settles | 420ms slats; 620ms hem after 180ms delay |
| Curtain menu idle | Pull cord | Gentle sway loop; hint label bobs | 4600ms sway loop; 2400ms bob after 400ms |
| Sheet open/close | Scrim and sheet | Fade scrim, sheet rises into place | 300ms |
| Case sheet open | Case-study panel | Panel entrance after a signboard press | 680ms |
| View content | Cards and rows | Staggered entrance sweeps and rings | 400–500ms entrances; 1800–4500ms decorative loops |
| Hover | Buttons and chips | Background/colour shift; arrow nudges | 200–300ms |
| Hover | Case thumbnails | Slow image scale to about 1.04 | 1200ms |
| Idle | LED dot on primary button | Blink in two steps | 1100ms loop |
| Idle | Kite and tail in scene | Bob and tail flutter | not recorded |
| Idle | Client logo string | Slow marquee drift | 40000ms linear loop |
| Signboards | Board content flip | Flip to next project | interval about 4200ms; flip duration not recorded |
| Tabs | Services panel | Panel content enters with rise/fade | 450ms |
| Accordion | FAQ answer | Height/opacity expand | not recorded |
| Carousel | Work slides | Slide/track movement | not recorded |
| Calculator | Total figure | Number rolls to new value | not recorded |
| Theme toggle | Page ground and text | Colour crossfade | 600ms background |
| Preloader | Progress bar and counter | Fill and count up, then overlay fades | not recorded |
| Scroll inside view | Blocks entering panel | Rise/fade reveal | 700–850ms |
| Reduced motion | All loops and reveals | Stopped or instant | 0ms |

Signature easings: a strong ease-out curve for view and block entrances, a springy overshoot curve for the curtain cord and signboard tags, linear for marquees and spins, and steps() frame easing for blinking, glinting, and pixel-character loops. Small character animations (thinking, sketching, waving) loop between 900ms and 2400ms in stepped frames. Decorative glints and badge spins run 5500–7000ms. Do not add parallax scrolling, smooth-scroll hijacking, or entrance animations beyond this table.

## Responsive

The main breakpoint is 820px: at and above it, the fixed left hero rail, right-hand scrolling view panels, centred bottom dock, and multi-column grids apply; below it (819px and under), the hero centres at the top at 90vw, view content becomes a single column scrolling beneath it, the dock compacts to the bottom-right, pricing and stat grids stack, the curtain menu becomes one column, and scenes swap to taller mobile crops. A portrait-tablet rule treats coarse-pointer screens roughly 820–1180px wide as scaled-up phones. Very small screens (380px and under) shrink display type further and tighten paddings; short landscape phones compress the hero so calls to action stay visible. Hover-only effects are disabled on touch; swipe replaces drag on the carousel and signboards. The human-check drag target grows on touch, and the sum fallback is always available. View panels carry bottom padding clearing the dock.

## What does not exist

No real multi-page routing, blog index, or industry sub-pages — destinations are views and sheets inside one page. No working website-review engine, speed test, email sending, booking calendar, payment, login, dashboard, or shop checkout. No live client websites behind "See it live" or case links; they open fictional case sheets or do nothing. No cookie or consent banner, no chat widget, no newsletter pop-up, no exit-intent overlay. No autoplay sound, no video with sound, no cursor trail, no parallax scroll-jacking. No pricing beyond the three packages and calculator add-ons stated here, and no currency conversion. Policy sheets are fictional summaries, not legal documents.

## Build

Build one self-contained page with inline styles and script. Structure: skip link; two decorative canvas layers (scene and effects) or equivalent layered pixel illustrations; preloader overlay; fixed header; main containing the fixed hero rail and nine view sections, each with its own scene background, tone (dark/light), hero-rail text, and scrolling blocks; dock navigation; curtain menu; modal sheets for booking, case study, accessibility, and policies. View switching updates the active view, hero-rail copy, dock state, document title, and URL hash without reload, and moves focus sensibly. The calculator computes totals and payback locally. Forms validate locally and show success states without network calls. Theme, sound, and accessibility toggles persist in local storage. Keep small square glyphs, stepped animation, 5px radii, hairlines, tiny mono labels.

## Verify

Check that: the page loads to the Home view with the preloader dismissing itself; all nine views swap from the dock and curtain menu with hero-rail text changing each time; signboards rotate and open case sheets; services tabs, FAQ accordions (one open at a time), work carousel (buttons, drag/swipe, keyboard), industry rows, and calculator totals/payback all respond; booking and review forms validate, the human check works by drag and by sum, and submissions show local success only; theme, sound (silent until toggled), and accessibility options work and persist; Escape closes sheets and menu and focus returns; at 390px wide nothing overlaps the dock and hero, buttons, and first block are reachable; with reduced motion on, loops stop and view swaps are instant; and no real brand, person, client, email, or external asset appears anywhere — example addresses.
