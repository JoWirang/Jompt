# Klara Holm Digital — Digital Design & Pagebuild-style Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds bold editorial studio portfolios with a disciplined two-colour system and a playful retro operating-system layer.

## Goal
Rebuild the Klara Holm Digital site as one single-page site (HTML, CSS, JS): red and white editorial type, a black hero work showcase, a four-step process, a scroll-driven work list, a full-viewport retro desktop holding the pricing window, clickable Testimonials and FAQ windows, and a red footer. Copy is verbatim from the live-site observation (23 Nov 2026, desktop 1919 px); responsive behaviour was not observed.

## Rules
- One self-contained `index.html`: inline CSS and JS only, no external resources, no font files, generic font stacks. No `<video>` or `<audio>` tag; imagery is CSS or inline SVG panels.
- Colours: strictly two UI colours, #CF1830 (signal red: brand, accents, key headlines, CTA) and #FFFFFF (white background). Body text near-black (no hex published, use a neutral near-black). Black only for the hero showcase background. The footer is solid red with white text. Colours inside picture content (retro desktop wallpaper blue sky, white clouds, green hills; pale sky blue; brushed silver; beige/terracotta desk; orange notebook; pale pink inactive list items) are image content, not UI colours.
- Typography (no font name is known): (a) heavy, wide geometric sans for the wordmark, headings, card titles, list names, footer wordmark ("U" with a flat base, near-circular "O"); (b) lighter narrower sans for body, nav and labels, often red, small or all caps; (c) italic serif for emphasis inside sans headings; (d) monospace for clocks, "OPEN FOR WORK", package codes, FAQ text and "[ LET'S TALK ]". The wordmark is by far the largest element.
- Do not add: a contact form, a Team section, a second "Selected Works" section, work-slider arrows, a testimonial carousel, a CRT monitor element, a copyright line, or the line "Book your free 30-minute discovery session".
- Red is used for large display type, accents and large buttons; clickable retro items are real buttons or links with a focus ring and accessible label; decoration must not look clickable.
- Respect `prefers-reduced-motion`.
- Reproduce the two observed inconsistencies as they are (see §6 and §7).

---

# Replica Specification

## §1 Identity
Klara Holm Digital, a digital design and Pagebuild-style studio portfolio (URL klaraholmdigital.example). Gallery description: "A bold, editorial portfolio for Klara Holm Digital, a Digital Design & Pagebuild studio, blending striking typography with playful retro UI to showcase custom brand and website work."

## §2 Navigation
Hero top row: left "Digital Design & Pagebuild Studio"; centre nav "Process", "Portfolio", "Pricing", "Book a call"; right, italic serif, "hello@klaraholmdigital.example". A sticky white header bar appears after scrolling past the hero (small red logo left, nav centre, email right). Cookie banner on first load, bottom left: "Who would've thought? We use cookies." with "Accept" and "Reject"; rejecting dismisses it and it does not return on reload.

## §3 Hero (white, red type)
Giant full-width wordmark "Klara Holm Digital". H1, right-aligned, three lines: "We build websites for / people who care / as much as we do" (the first two lines red sans, the third red italic serif). Bottom left, red monospace, live ticking: "LOCAL TIME / 19:43:49 (GMT+1)" (build a real ticking clock). Bottom right, red monospace with a small red diamond: "◆ OPEN FOR WORK".

## §4 Hero work showcase (black, no heading)
A black square rises from the bottom of the hero and fills the screen with one large flat website screenshot at a time (crossfading Pharma project -> Numera -> Torque -> back):
- Medlane (healthcare SaaS): "Pharmacy compliance / without the stress", "Medlane turns regulatory chaos into routine. AI tooling, automated tracking, proactive alerts, and audit-ready documentation, so you can focus on the business, not paperwork.", "ALPHA COHORT NOW OPEN!", "Compliance still lives in spreadsheets and brittle portals, wasting hours and risking fines. Missed renewals, expired competencies, and lost logs aren't just inconvenient - they're dangerous.", stats "5-20%", "10-30%", "$100k+".
- Torque Hire: "Driving automotive innovation through talent", "Engineering, recruitment and consulting services for automotive", "Hey, we were looking for you!", "PREPARE FOR THE CHANGE".
- Numera: orange notebook on a green cutting mat, silver lift with a framed poster "numera.example" showing a hand holding a calculator.
Below it, a red sans strip: "DESIGN + PAGEBUILD + STRATEGY = FULL CIRCLE". Whether the showcase also loops continuously is not verified.

## §5 Intro, Process, Selected Work
**Intro (white):** H2 "Your website isn't an expensive decoration. It's the sharpest point of your digital presence." (italic serif on "an expensive decoration" and "digital presence."). Right column, large: "First, we understand where you are → then we build the clearest path to where you're going." (italic serif on "then we build the clearest path to" and "where you're going."). A team selfie photo top right (bearded man and blonde woman, blue sky) as a panel. Paragraph: "Design, strategy, development, automation, you name it. We cover the full loop so your business never has to start over somewhere new. One studio → Full circle." Then "The road can get bumpy. We keep you rolling regardless." Right-aligned oval outline label "Our Process".

**Our Process:** diagram "A" -> red arrow -> "B" with the copy "We map the angles before we smooth them out. Where you are, where you're going, what's standing in between." Four tall red cards in a row with staggered tops:
- 01 "Discovery & Strategy" — "We map the angles before we smooth them out. Where you are, where you're going, what's standing in between."
- 02 "Design Iterations" — "Brand, visual systems, web design — crafted into something credible and built to last. No templates."
- 03 "Pagebuild" — "We build with the precision of designer and the speed of dev who've done it a hundred times." (copied exactly, "the precision of designer")
- 04 "Post-launch Support" — "We don't shape you to fit our process. It's the process that bends to make you comfortable to collaborate" (no closing punctuation)
A white dashed line runs across the cards with a wavy white line below and a white outline polygon "wheel" rolling along the dashed line (exact shape unverified; build a simple outline polygon).

**Selected Work** (heading appears once, singular): H2 "Selected / Work" ("Work" italic serif). Right paragraph: "Thoughtful design shaped by curiosity, crafted with intention, and delivered with the attention you deserve." Left list, large: "01. Medlane — BRAND, DESIGN, PAGEBUILD"; "02. torque-hire — BRAND, DESIGN"; "03. Numera — BRAND, DESIGN, PAGEBUILD". The right side shows one large staged photo per project: Medlane — desktop monitor against a pale blue sky with green shrubs and purple flowers; torque-hire — tablet on a brushed-silver frame with screws and large red outline text "PREPARE FOR THE CHANGE"; Numera — phone on a terrazzo stand on a desk with a book, a glass of pencils and a lamp, showing "Maths without stress or barriers". A rotating circular text link overlaps each image: "•••EXPLORE MORE•••EXPLORE MORE•••EXPLORE MORE" with a red circle button and white arrow. The active item changes by scroll position only (red active, pale pink inactive, a state with none highlighted at the boundaries); hover changes nothing; no arrows.

## §6 Pricing on the retro desktop
A full-viewport retro desktop (blue sky, white clouds, green hills). Right edge, top to bottom: "Ziggy.png" (ginger cat), "Nadia.png" (woman's photo), "Adrian.png" (bearded man in a hat), blue folder "Testimonials", white document icon "FAQ.md". Bottom-right taskbar-like strip with battery, USB, search and Wi-Fi icons and a live clock of the visitor's local time (for example "Mon, Nov 23 1:49 AM"). A window "Pricing.html" (red bold sans, red dot and two grey diamonds as controls) sits bottom left, with an oval outline label "Our packages". Three tear-off ticket cards:
- "Essentials" (label "ESN", code "NEU/PKG.01-E1") — "We shape your early presence into a sharp, credible website built to launch fast and roll smoothly." Features "1-3 pages", "Custom visual direction", "Conversion focused layout". "PRICE STARTS AT: $2,500". "IDEAS ARE NOT RECYCLABLE". "CREATIVE MATERIAL, DO NOT RECYCLE!" "TEAR ALONG LINE" with barcode. Link "Schedule Free Call".
- "Growth" (label "GRO", code "NEU/PKG.02-G1") — "You already have motion. Now we reduce friction. A structured system designed to keep you moving forward." Features "5-8 custom pages + unlimited CMS", "Complete brand identity", "External Integrations". "PRICE STARTS AT: $5,000". "100% ORIGINAL AND HUMAN-MADE". "100% ORGANIC AND HUMAN PRODUCED". QR code and a solid red "Schedule Free Call" button.
- "Enterprise" (label "ENT", code "NEU/PKG.03-E2") — "At scale, rough edges cost time and revenue. We design scalable system that keep your company rolling at full speed." Features ">10 pages + unlimited CMS", "Full design system", "Custom solutions". "PRICE STARTS AT: $8,000". Both "STORES IN DIRECT ACCESS OF CLIENTS" and "STORE IN DIRECT ACCESS OF CLIENTS" appear on the card (reproduce both; do not fix). QR code and barcode. Link "Schedule Free Call".
Below the cards: "Quality is non-negotiable." — "No matter the package, every project is responsive, performance-optimized, cross-browser tested, SEO-ready, accessible, and built with clean architecture." Interstitial caption "We keep our focus on / important things" ("important things" italic serif). There is no pricing "Learn More" link.

**Testimonials window** (opened from the blue folder; white window, red title, same window controls). Left list of five people with red person icons: "Luka P / Medlane.rx", "Alec Johansen / Numera", "Wes Backman / fundcode", "Pavel Lindqvist / ICOMPEX", "Kasia Podolski / Cashly"; the selected row turns solid red with white text. Right: grey panel with the name in red and a red speech-bubble quote. Verified quotes: Kasia Podolski (Cashly), "Your deep expertise in web development and proactive approach to problem-solving stand out the most." — 28 May 2024; Alec Johansen (Numera), "It's a pure pleasure working with You. You outdid yourselves with every chaotic idea I asked you to implement." — 20 December 2025. Observed inconsistency to reproduce: on first open "Luka P" is highlighted but the panel shows Kasia Podolski's quote "Thank you! It's been fun working with you as well. Made this crazy project feel like a real company!" — 12 January 2026; after clicking any name the panel matches. Quotes for Wes Backman ("I am 100% satisfied and can only hope that You maintain your current, very high standard of services" — 5 June 2024) and Pavel Lindqvist ("Thank you! The work was done meticulously and within the deadlines." — 10 January 2024) came from an earlier text fetch and were not seen in the browser. The window stays open while scrolling.

**FAQ window** (from "FAQ.md"; white, red monospace text, numbered lines 1-118, red scrollbar thumb, scrolls inside): "FAQ (frequently asked questions)" then 7 Q&As: "1. What exactly do you do?" — "We're a small studio specializing in websites — from strategy and design to development and ongoing support."; "2. How much does a website cost?" — "Pricing starts at $2,500 for Essentials, $5,000 for Growth and $8,000 for Enterprise. Every project is custom, so the final cost depends on scope."; "3. How long does it take?" — "A standard landing page takes around 2 weeks. Bigger projects take 4-6 weeks, depending on scope."; "4. Can you update my current website?" — "Absolutely. We work with existing projects, whether it's a small tweak, a redesign, or ongoing support."; "5. Do you design only, or develop as well?" — "We do both — design and development are part of every project, so nothing gets lost in translation."; "6. Will I be able to edit the site myself?" — "Yes. Every site is built so you can update text, images, and pages without touching code."; "7. Who will I work with?" — "Every project is handled directly by our core team: Nadia, our build specialist, and Adrian, our designer."

## §7 Contact and footer
Heading "Ready to get your / business in shape?" ("business in shape?" italic serif). Paragraph "Treat it like a first date. We'll get to know each other better, with no obligations. No worries, the check is on us" (no full stop). A red diamond (rotated square) with white "[ LET'S TALK ]" on a full-width red dashed rule. No form. Footer, solid red with white text: left "hello@klaraholmdigital.example" (italic serif); centre live "LOCAL TIME 19:56:47 (GMT+1)"; right columns "Instagram / Drafted / Showfolio / Linknet / Clasp" and "Process / Portfolio / Pricing / Privacy Policy / Cookie Settings"; at the bottom a giant white "Klara Holm Digital" cut off by the page bottom. No copyright line.

## §8A Motion Table
No durations, easings or libraries could be read; none are claimed. Everything is scroll-driven and reversible.
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero wordmark and H1 move and fade | Scroll | As the black showcase rises | Verified |
| 2 | Black showcase grows | Scroll | Black square grows from the hero bottom to full screen; screenshots zoom into their own sections and crossfade | Verified |
| 3 | Intro lines | Scroll | Lines shift, overlap and fade in and out | Verified |
| 4 | Process cards | Scroll | Rise from below, sink back on scroll up | Verified |
| 5 | Wheel | Scroll | Rolls along the dashed line, rotating, left to right on scroll down | Verified |
| 6 | Work list | Scroll | Active item 01 -> 02 -> 03, photo crossfades; no hover effect | Verified |
| 7 | Pricing zoom | Scroll | White gap, soft blue gradient blob grows to fill the screen with the caption (first lines blur, "important things" stays sharp), then three cards rise tilted in 3D and rotate one by one to face forward (Essentials white, Growth white, Enterprise red) | Verified |
| 8 | Pricing window | Scroll | Shrinks to a small window bottom left, grows back on scroll up | Verified |
| 9 | Windows | Click | Testimonials / FAQ windows open and stay open | Verified |
| 10 | Live clocks | Time | Hero, desktop and footer clocks tick | Verified |
| 11 | Load animation | Load | Hero already final on load | Not verified |
| 12 | Showcase continuous loop | Load | Not seen | Not verified |

## Responsive
Not verified (desktop 1919 px only). Stack sections on narrow screens and keep the red and white discipline.

## What Does Not Exist
A contact form; a Team section; a second "Selected Works" section; work slider arrows; a testimonial carousel; a CRT monitor frame; a copyright line; a "Learn More" link on pricing cards; a preloader.

## Build
One `index.html`. Sticky header after the hero, black showcase with CSS-drawn project screens, scroll-driven work list and cards, retro desktop with draggable-looking (not required) windows opened by click, live clocks via JS, cookie banner via session storage.

## Verify
- Prices read $2,500, $5,000, $8,000 and the FAQ repeats them.
- The Enterprise card carries both "STORES" and "STORE" variants; the Testimonials initial-state mismatch is reproduced.
- Process card 03 reads "the precision of designer" with no "a".
- Reduced motion shows static sections.
