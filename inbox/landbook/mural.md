---
title: Canvasfield — Visual Workspace for Team Alignment
sourceUrl: https://www.mural.co
siteType: SaaS
author: tole
tags: saas, collaboration, canvas, ai-workspace, enterprise
---

# Canvasfield — Visual Workspace for Team Alignment

## Role

You are a front-end developer building a bright, enterprise software marketing homepage for a fictional company called Canvasfield, an artificial-intelligence-assisted visual workspace where distributed teams plan, discuss, and execute work together on one shared infinite canvas board. The page must feel energetic and optimistic rather than corporate-grey: white ground, near-black ink, saturated blue as the primary action colour, and playful accent washes of lemon yellow, jade green, and coral red used in small, deliberate doses on cards, sticky-note shapes, and section panels. Headlines are short, punchy, three-beat statements set very large in a confident grotesque sans; body copy is plain, benefit-led, and never longer than two or three lines per block. Every screenshot, customer logo, portrait, and product visual is a labelled placeholder box with a short caption describing what belongs there; you never fetch real photography, real logos, real product imagery, or real fonts, and every link points to a placeholder address on the example domain.

Evidence note, stated plainly so the build stays honest: rendered-motion CDP capture was obtained on re-capture (batch R32) at desktop 1440x900 and mobile 390x844. Genuine started CDP events, excluding loader, spinner, consent, and popup artifacts, were 207 desktop (245 raw CDP events) and 128 mobile (159 raw). Structure, section order, navigation labels in paraphrase, headline topics, and card topics below come from the homepage document; colours and breakpoints come from the homepage's own linked stylesheets and inline style blocks; every duration in §8A is a measured CDP row from that capture. Anything not observed in capture is labelled "not recorded" rather than invented. No cookie, consent, or popup control was clicked or hovered during capture; gate targets were zero on both viewports, click targets were only the desktop navigation dropdown toggles and the mobile menu button, and hover targets were navigation, logo, button, card, and footer elements.

## Goal

Recreate the feeling of a team thinking out loud together on one big shared wall painting of ideas — except the wall is software, infinite, and searchable. Within the first screen a visitor should understand three things: this is a visual workspace, it is assisted by artificial intelligence, and the next steps are to start free or book a demonstration. Scrolling should then answer, in order: which kind of team am I, who already trusts this, what outcomes does it produce in numbers, how does the assistant help, which departments does it serve, what are the product pillars, what method sits behind it, what do customers say, what is new, and how do I start. Success means the page reads as one continuous argument from promise to proof to invitation, every section earns its place with a distinct layout rhythm — tabbed panels, logo strip, statistic cards, department cards, pillar list, testimonial rail, article cards — and no section collapses into a generic three-column feature grid repeated without variation. Copy is fictionalised throughout: invent the company name, customer names, statistics phrasing, quotations, and article titles in the same spirit, never reproducing real wording.

## Rules

- Build one self-contained homepage; no routing, no real authentication, no real form submission, no external assets of any kind.
- All copy is fictionalised. Invent brand, product, method, customer, and article names; paraphrase every headline topic rather than copying wording.
- Every link uses a placeholder address on the example domain, for example https://canvasfield.example/pricing and https://canvasfield.example/demo.
- Every image, screenshot, logo, portrait, and video area is a labelled placeholder box stating its intended content and aspect ratio.
- Use at most the seven measured colours listed in §1 as literal colour values; derive tints by opacity over white or near-black rather than introducing new hues.
- Describe type by character only; never name a real typeface and never load a web font. Use a system grotesque stack.
- Do not build a cookie or consent banner of any kind, and do not build a chat widget, exit-intent popup, or newsletter modal.
- Motion follows §8A exactly: only measured CDP values may be implemented as timed animation; everything labelled "not recorded" is built static or with an instant state change.
- Interactive-looking controls (tabs, menus, carousels, accordions) must work with keyboard focus and visible focus rings, even though their original animation timing is not recorded.
- The page must remain fully legible and usable with scripts disabled: all sections, cards, and calls to action present in document order.
- Never claim a statistic, customer, or certification is real; placeholder captions make the fictional status obvious in the build itself.

# Replica Specification

## §1 Palette and type

Measured palette, taken only from the homepage's own linked stylesheets and inline style blocks; these seven values are the only literal colours permitted in the build. Primary action blue #5887ff carries buttons, links, and the hero accent. Deep indigo #195ad7 is its darker companion for hover depth, footer panels, and headline emphasis. Lemon #ffe146, jade #00c27a, and coral #ff4b4b are the playful accent trio: sticky-note shapes, tab highlights, statistic card washes, and small badges, always in small areas against white, never as full-section backgrounds except for one pale wash derived by opacity. Cool border grey #dce1e5 draws hairlines, card outlines, and dividers. Near-black ink #1e1e1e sets headlines and body text. White itself is the page ground and is treated as the absence of colour rather than an eighth palette entry; greys for secondary text are near-black at reduced opacity, and pale section washes are the accent trio at low opacity over white, so no additional literal colour is needed anywhere.

Type character: a humanist grotesque sans throughout, with a slightly quirky, friendly cut — rounded terminals, open apertures, confident weight contrast between a heavy display weight for headlines and a regular weight for body. Display headlines are tight-tracked, sentence-case, and broken into short stacked phrases; eyebrow labels above section headlines are small, uppercase, letter-spaced, and coloured with the primary blue or near-black at reduced opacity. Body text sits at a comfortable reading size with generous line height; card titles are semibold and one step above body; statistic numerals are display-weight and several times body size. Buttons are semibold, sentence-case, pill or generously rounded rectangles. No serif appears anywhere; numerals are tabular where statistics align in a row. Exact type sizes, weights as numbers, and letter-spacing values from rendered capture are not recorded, so choose a coherent modular scale that preserves the hierarchy described here rather than claiming measured sizes.

Layout character: a wide centred container with generous side gutters on desktop, sections separated by large vertical padding rather than rules, cards with soft corners and hairline borders, and occasional full-bleed pale panels that break the white rhythm. Imagery placeholders favour wide landscape ratios for product screenshots and square or portrait ratios for people. The overall density is airy at the top of the page and denser in the footer, which is a many-column link directory.

## §2 Header and navigation

A slim top header carries the fictional wordmark at left as a text placeholder, a primary navigation row in the centre, and account actions at right: a plain text sign-in link, a secondary outlined button inviting the visitor to book a demonstration, and a primary filled blue button inviting them to start free. Navigation groups, paraphrased by topic, are: Product, Solutions, Enterprise, Services, and Resources, each opening a dropdown panel. The Product panel lists an overview, the artificial-intelligence assistant, safety and regulation notes, developer offerings, templates, and integrations. The Solutions panel splits into teams — research and development, consulting, marketing, sales, design — and use cases such as brainstorming, agile practice, strategic planning, journey mapping, process mapping, and client collaboration. The Enterprise and Services panels pair a short value statement with one call to action each, for large organisations and for facilitated method services respectively. The Resources panel lists articles, events, webinars, case studies, news, product updates, and a help centre, plus a pricing link. Dropdown opening behaviour, panel animation, and hover intent timing are not recorded; implement panels that open on hover and on keyboard focus with an instant or stylesheet-measured transition only, and close on escape. On narrow screens the navigation collapses behind a menu button; the mobile menu's structure beyond that is not recorded, so present the same groups as an accordion list. A duplicate compact header variant exists in the document for smaller viewports; treat it as the same header restyled, not a second navigation.

## §3 Hero

The hero is a centred, text-first composition on white. A very large three-beat headline stacks three short imperative phrases — the fictional equivalent of aligning, accelerating, and standing out — each phrase possibly on its own line, with one word or phrase emphasised in primary blue. Beneath it, a two-to-three-line subheading explains that the platform turns team alignment into an ongoing way of working, connecting strategy to execution in one shared workspace. Below the subheading sits an email capture row: an email input with a start-free button, accompanied by a small-print line noting agreement to fictional collaborator and privacy notices, with success and error message placeholders defined but hidden. Under the form, a wide product screenshot placeholder shows the canvas board populated with sticky notes, diagrams, and cursors, captioned as the shared workspace. Whether the hero screenshot animates, parallaxes, or cycles is not recorded; keep it static. The hero's exact vertical spacing and headline size from rendered capture are not recorded.

## §4 Team selector tabs

Directly under the hero, a tabbed selector asks which team the visitor belongs to, with four tabs: research and development, sales, marketing, and consulting. Each tab panel pairs a short paragraph with one specific call to action and a supporting visual placeholder. The research panel promises streamlining from idea to launch so teams design smarter and build with confidence, with an action about visualising a concept. The sales panel promises strategic account plans and stakeholder mapping that shorten time-to-close, with an action about mapping a funnel. The marketing panel promises go-to-market mapping and unified campaign messaging, with an action about defining strategy. The consulting panel promises facilitated workshops and visual problem-solving with clients, with an action about mapping relationships. Tab switching animation is not recorded; switch panels instantly, keep the active tab underlined or washed in an accent colour, and make tabs fully keyboard operable. The document contains this block twice, apparently for different viewports; build it once responsively.

## §5 Logo strip and outcome proof

A trust section opens with a headline stating that brands around the world rely on the platform, followed by a row or grid of customer logo placeholders, each a neutral box captioned as a customer logo. Logo count, arrangement animation, and any marquee behaviour are not recorded; use a static wrapped row. Next, a statement section argues that seeing is how teams reach faster outcomes: when ideas are visible, progress accelerates, and the workspace plus assistant bring alignment instantly. This pairs a headline and paragraph with a large visual placeholder. Then a results section insists on showing rather than telling, inviting the visitor to learn from customer outcomes, with three statistic cards: a percentage increase in sales onboarding efficiency, days per week returned to a sales team, and hours saved in workshop preparation per year — each card with a large numeral, a one-line label, and a learn-more link, washed in a different accent tint. Exact statistic values are fictionalised; keep the three topics and the numeral-first card design. Card hover was measured in mobile CDP capture as a border-colour and box-shadow change; see §8A.

## §6 Assistant section

An eyebrow introduces the assistant as being by the visitor's side, followed by a headline about artificial-intelligence-powered workflows that move teams forward, a paragraph covering kickoff to retrospective, and a link to learn more about the assistant. The visual placeholder shows an assistant panel summarising sticky notes into themes and next steps. Whether this section contains a video, an interactive demo, or animated typing is not recorded; a static captioned placeholder is correct. Keep the layout alternating with neighbouring sections: if the proof section is text-left, this one is visual-left, preserving a zig-zag reading rhythm down the page.

## §7 Departments and product pillars

A who-we-serve section carries a three-beat headline about sales closing, marketing captivating, and products delivering, a supporting paragraph about aligning faster and scaling results, and a book-a-demonstration button. Four department cards follow — research and development, sales, marketing, consulting — each with a one-line promise and a verb-led action link in the spirit of start building, start closing, start converting, start scaling. Then a product pillars section, eyebrowed as the product line, headlines solutions for high-performing teams and presents four pillars, apparently as a selectable list beside a changing panel: real-time collaborative workspaces built on a shared infinite canvas; streamlined workflows and expert-designed templates with assistant guidance; assistant-powered insight and decision acceleration; and intelligent integrations with the rest of the tool stack. Each pillar panel has a paragraph and one action link. Pillar switching behaviour and any auto-advance are not recorded; implement a simple selectable list with instant panel change. Department card imagery, if any, is placeholder boxes with department captions.

## §8 Method, voices, resources, and closing

A method section presents a fictional facilitation system for everyday problem-solvers: an eyebrow naming the system, a headline about alignment fuelling transformation, a paragraph promising practical tools to think creatively and collaborate effectively, and a start-innovating action, beside a workshop visual placeholder. A customer voices section, eyebrowed as customer voices, headlines what customers say and presents at least three quotation cards with fictional names and roles — a chief product owner describing moving from in-person whiteboards to remote visual collaboration, a research director describing facilitating customer discussions, and a transformation lead describing listening to feedback — plus a link to explore customer outcomes. Whether quotations rotate in a carousel is not recorded; a static grid or a manually stepped rail with instant change is acceptable. A resources section headlines latest insights and updates with three article cards, each carrying a category label, title, short summary, and read link, covering topics such as year-end budget use, release notes, and planning templates for the coming year, plus an explore-resources link. A sizing section headlines that the platform is designed for businesses of all sizes, reassures with no credit card, cancel anytime, and instant setup, and offers start-free and see-pricing actions. The closing section returns to the seeing-is-how motif with a headline asking whether the visitor is ready to see what everyone is talking about, a short affirmation line, and a final start-free action on a pale accent-washed panel. The footer is a dense directory: social icon placeholders, then columns for products, solutions, resources, company, applications, and legal, ending with fictional copyright and trademark small print and links to privacy choices and customer reviews. Footer column count on mobile and any accordion behaviour are not recorded.

## §8A Motion Table

Capture status, stated once and governing the whole table: rendered-motion CDP capture was obtained on re-capture (batch R32) at desktop 1440x900 and mobile 390x844, with 207 genuine started events on desktop (245 raw) and 128 genuine started events on mobile (159 raw), excluding loader, spinner, consent, and popup artifacts. Every timed row below is a measured CDP row only; no duration is invented, and anything not observed is "not recorded". Repeated identical transitions from repeated hovers are listed once.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Hover, desktop and mobile capture | Navigation links and dropdown toggles | Background colour change, ease | 200ms |
| Hover, desktop and mobile capture | Primary and outline buttons | Background position-x change, cubic-bezier(0.23, 1, 0.32, 1) | 300ms |
| Hover, mobile capture | Content cards | Border colour (all four sides) and box shadow change, ease | 200ms |
| Hover, mobile capture | Button variant with icon gap | Outline width, row gap, and column gap change, cubic-bezier(0.23, 1, 0.32, 1) | 300ms |
| Scroll | Section reveals | Not recorded — no scroll-reveal opacity or transform event observed in capture | not recorded |
| Click | Navigation dropdown panels | Panel opening animation not recorded; only the toggle background colour row above was measured | not recorded |
| Click | Team selector tabs | Not recorded — not clicked in capture | not recorded |
| Click | Product pillar selector | Not recorded — not clicked in capture | not recorded |
| Auto or manual | Testimonial rail | Not recorded — not observed in capture | not recorded |
| Load | Hero entrance | Not recorded — no hero entrance event observed in capture | not recorded |
| Scroll | Parallax or pinned canvas visual | Not recorded — not observed in capture | not recorded |

Notes on the table: implement only the measured CDP transitions above on the corresponding element kinds, and leave everything labelled "not recorded" static or instant. Loader, spinner, consent, and popup artifacts observed during capture are excluded from the genuine counts and must not be replicated; in particular, do not build any cookie or consent banner, chat widget, or popup.

## Responsive

Measured breakpoints from the homepage's own linked stylesheets are max-width 991px, max-width 767px, and max-width 479px, with one min-width 768px rule; build against those three thresholds. Above 991px: full navigation row, centred hero, four-across department cards, three-across statistic and article cards, pillar list beside its panel, and the full footer directory. Between 768px and 991px: navigation may compress or collapse behind the menu button, department cards wrap two by two, statistic and article cards may wrap with the third card full width or centred, and the pillar selector stacks above its panel. Between 480px and 767px: single-column stacking for cards, team tabs become a horizontally scrollable row or a two-by-two grid, the email capture row stacks input above button, and footer columns wrap two by two. At or below 479px: headline sizes step down, gutters narrow, all cards are full width, buttons stretch to comfortable tap targets, and the footer becomes a single column or accordion. Exact rendered behaviour at each breakpoint — which elements hide, reorder, or resize, and by how much — was not separately verified beyond the desktop 1440x900 and mobile 390x844 captures; the arrangements above are the honest structural inference from the document and breakpoints. Nothing may overflow horizontally at any width, and placeholder boxes keep their aspect ratios while shrinking.

## What does not exist

- No cookie or consent banner, and no consent settings panel, anywhere in the build.
- No real brand name, logo, customer logo, portrait, screenshot, or article imagery; placeholders only.
- No real typeface name and no loaded web font.
- No working sign-in, account creation, demonstration booking, or email submission; forms are inert with defined-but-hidden message placeholders.
- No live canvas editor, real-time cursors, commenting, or collaboration simulation.
- No chat widget, support bubble, exit-intent popup, or newsletter modal.
- No pricing table on this homepage; pricing is a footer and header link only.
- No blog index, article body, help centre, or any second page; this is one homepage only.
- No invented animation: no scroll reveals, parallax, marquees, counters, or carousels with guessed timing.
- No colour outside the seven measured values in §1, and no gradient that introduces an unmeasured hue.
- No claim that any statistic, quotation, customer, or certification shown is real.

## Build

Build a single self-contained page with semantic landmarks: header with navigation, main containing the hero, team selector, logo strip, outcome proof, assistant, departments, pillars, method, voices, resources, sizing, and closing sections in that order, then the footer directory. Use the seven measured colours as the only literal colour values, with opacity-derived tints for washes and secondary text. Set type in a system grotesque stack with a clear modular scale: display headlines, section headlines, card titles, body, small print, and uppercase eyebrows. Implement the header dropdowns, team tabs, and pillar selector with real buttons, aria-expanded and aria-selected states, escape-to-close, and visible focus rings; panel changes are instant except where a measured CDP transition from §8A applies. The email form prevents submission and reveals the appropriate hidden message placeholder only as a demonstration of state, clearly fictional. Every placeholder box carries a visible caption and a subtle hatch or wash so the page reads as a specification build rather than a counterfeit. All links point to placeholder addresses on the example domain. Keep the document usable without scripts: dropdown content, tab panels, and pillar panels must not be permanently hidden by markup alone. Respect reduced-motion preferences by disabling the measured transitions.

## Verify

- Confirm the header, hero, team selector, logo strip, proof, assistant, departments, pillars, method, voices, resources, sizing, closing, and footer appear once each, in order.
- Confirm only the seven §1 colours appear as literal colour values anywhere in the build, and every other tone is opacity-derived.
- Confirm no real brand, customer, person, typeface, or product name appears, and every link uses the example domain.
- Confirm every image area is a labelled placeholder and no external asset is requested.
- Confirm dropdowns, tabs, and the pillar selector work by keyboard, show focus, and close or switch without invented animation timing.
- Confirm every timed transition in the build matches a measured §8A row, and everything labelled "not recorded" is static.
- Confirm the layout holds at widths just above and below 991px, 767px, and 479px with no horizontal overflow.
- Confirm there is no cookie banner, chat widget, popup, pricing table, or second page.
- Confirm every timed transition matches a measured CDP row in §8A and that no loader, spinner, consent, or popup artifact is replicated.
