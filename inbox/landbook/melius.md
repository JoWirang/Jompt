---
title: Canvasforge — Node Canvas for Creative Teams
sourceUrl: https://www.melius.com
siteType: SaaS
author: tole
tags: ai-canvas, creative-tools, landing-page, pricing, node-editor
---

# Canvasforge — Node Canvas for Creative Teams

## Role
You are a senior front-end engineer and product designer building a single-page marketing site for a fictional AI creative platform. Work only from this specification. Recreate the structure, rhythm, density, and interaction character described here with entirely fictional branding, people, companies, products, model names, prices, and copy. Do not fetch, copy, or embed any real site, logo, photograph, video, or text.

## Goal
Build a polished, responsive landing page that sells one idea: creative work as a visible graph of connected steps rather than a single chat thread. A visitor should understand within the first screen that they describe an outcome, an assistant wires image, video, and audio steps together, every prompt stays editable, and any step can be re-run or branched. The page then proves that idea with a showcase wall, trusted-by proof, audience-specific solution panels, transparent tiered pricing with a billing toggle, a detailed FAQ, and a newsletter footer. The primary conversion everywhere is starting free; the secondary conversion is connecting an external agent.

## Rules
- Use only the fictional brand name Canvasforge and the fictional assistant name Forge throughout. Invent all customer names, testimonial subjects, model names, and campaign examples.
- Every visual asset is a labelled placeholder box with a short caption inside it, for example "Placeholder: sneaker campaign still". Never hotlink media and never leave an empty grey void without a label.
- Links use .example addresses only, such as https://canvasforge.example/pricing, and email fields use hello@canvasforge.example style placeholders. Never use a real domain.
- No cookie banner, consent dialog, privacy popup, or newsletter modal is replicated anywhere on the page. The newsletter is a plain inline footer form only.
- Measured colour values in section 1 are the only hex values allowed in the build. Everything else is described in words and derived from those swatches by opacity.
- Type is described by character only. Use a clean geometric-humanist sans for interface and headlines and a neutral monospace for labels, tags, prices, and node metadata. Do not load or name any proprietary typeface.
- Motion must follow the motion table in section 8A exactly where a duration is given. Where the table says "not recorded", use a restrained fade or no motion and do not invent a timing claim.
- Respect prefers-reduced-motion: disable looping grain, glow, marquee, and cycling marks, and make reveals instant.
- Keep all interactive controls keyboard reachable with visible focus rings, real button elements for toggles and accordions, and aria-expanded state on every disclosure.

# Replica Specification

## §1 Palette and type
The page sits on a warm near-white ground with near-black ink, one loud signal orange used sparingly for the primary action and glowing accents, a soft butter yellow for highlight tags and selected states, and a small amount of electric blue reserved for links inside dense text and focus-adjacent details. Measured swatches, and the only hex values permitted: signal orange #f04e23; ink #0e0e0e; paper #fafafa; warm charcoal #1a1616; hairline grey #d9d9d9; butter yellow #fff78b; electric blue #476cff. Derive secondary text, borders, and shadows from ink and hairline grey at reduced opacity. Cards are paper on paper, separated by hairlines and very soft shadows rather than heavy fills; dark panels invert to warm charcoal with paper text and orange glow bleeding from one corner.

Headlines are a tight, confident sans at large sizes with slightly negative tracking and short line lengths, often two lines maximum. Body copy is the same family at a calm reading size with generous line height. Eyebrow labels, node tags, model chips, prices, and footer column heads use the monospace in small sizes, sometimes uppercase with wide tracking. Buttons are pill or softly rounded rectangles with medium-weight sans labels; the primary button is ink-filled with paper text or orange-filled where it must shout, and secondary buttons are outlined hairline pills. Highlighted words inside headlines sit on butter-yellow tag shapes with slightly irregular rounded corners, like a sticker pressed onto the sentence.

Layout rhythm: a centred content column with wide side gutters on desktop, sections separated by large vertical breathing room and hairline rules, and alternating alignment so proof and pricing feel denser than the airy hero. Corner radii are generous on cards and media tiles, small on chips and tags.

## Announcement bar and header
A slim announcement bar sits above the header: a small "New" pill, one short sentence announcing a fictional character-swap feature for video, a "Learn more" text link, and a compact "Try it" button on the right. The bar is ink-dark with paper text and dismisses only if a close control is provided; keep it static if unsure, as its dismissal timing was not recorded.

Below it, a sticky header with the fictional wordmark on the left, centre navigation items Product, Solutions, Company, Creator Program, Enterprise, and Pricing, and on the right a quiet Sign In link plus a filled Start for Free button. Product, Solutions, and Company open dropdown panels on hover or focus on desktop, each panel listing a handful of fictional destinations with one-line descriptions. The header background is paper at high opacity with a hairline bottom border once scrolled. On mobile the centre nav collapses into a menu button that opens a full-width panel with the same items stacked, Sign In, and the primary button full width. Menu open and close timing: not recorded.

## Hero
The hero opens with a dense, playful wall of media tiles rather than a single screenshot: a masonry-like grid of labelled placeholder boxes in mixed aspect ratios, each captioned with a use case such as "UGC ad", "Billboard", "Character swap", "Product shot", "Fashion film", "Fight scene", "Ad hook", "Beauty close-up", "360 product spin", "Subway ad", "Trend remix", "Campaign hero", "Explainer", "B-roll", "Title sequence", and "Product page video". Each tile carries a small chip naming the fictional tool that made it and an "Open" affordance in a corner. Tiles have rounded corners, hairline borders, and a subtle lift on hover. A soft orange blurred glow sits behind part of the wall, and a fine animated grain overlays the hero ground at very low opacity.

Beneath or overlaid at the base of the wall, the headline reads in two beats: a large line "Create anything you imagine" that can rotate its second half through variants such as "Create any campaign you imagine", with the rotating words carried on butter-yellow highlight tags. Supporting copy in two short sentences: AI agents for creative work; your vision exactly as imagined. Two actions follow: a filled Get started for free button and an outlined Connect your agent button. A small reassurance line under the buttons notes free sign-up and pay-only-for-generation in fictional terms. Image tiles fade in as they load; the exact stagger order was not recorded, so use a simple grouped fade.

## Trusted-by and case studies
A section headed "Trusted by creative teams of all sizes" presents three case-study cards in a row on desktop. Each card has a labelled placeholder visual, a fictional company name, a one-sentence outcome headline in the pattern "How [company] brought its creative production in-house", "How [company] turns early ideas into concepts clients can see", and "How [company] turns an idea into a finished video in a day", plus a "Read case study" link with an arrow. Under the cards, a logo wall of roughly two dozen fictional wordmarks in muted ink at low opacity, set as plain text wordmarks in varied weights so no real logo is imitated. The wall may drift as a slow marquee on wide screens and must pause on hover and under reduced motion; marquee speed was not recorded. Industry words — Advertising, E-commerce, Filmmaking, Fashion, Branding — appear as a quiet row of mono labels closing the section.

## Prompt-to-canvas demonstration
A demonstration section shows one typed brief, for example "Design a product launch campaign for a new sneaker drop…", in a prompt field with a caret, and below it a node graph: connected cards labelled Product Mockup, Image Studio Shot, Lifestyle Moment, Pack Shot, PDP Image, and Product Motion, each card carrying a fictional model chip, a media-type tag (Image or Video), and a labelled placeholder thumbnail. Curved connector wires join the cards left to right and branch where one still feeds two motions. One wire carries a travelling glow. A second, smaller graph shows a fashion workflow — Still Sketch, Character Study, Movie Cut 1, Movie Cut 2, Croquis, Fabric Swatch, Garment Mockup, Campaign Garment — and a third shows identity work — Icon 01 to Icon 04, Selected Mark, Website Mockup, OOH Billboard. Tabs or a segmented control switch between the three example graphs; switching timing was not recorded. The point to communicate visually: every prompt is visible, editable, and re-runnable, and swapping one node does not rebuild the rest.

## Solutions by audience
A section headed "Solutions" with five audience panels: Agencies, CD/Filmmakers, Marketers, E-commerce, and GTM / Growth. Each panel pairs a mono tag row (for Agencies: Concept Boards, Campaign Variants, Treatment Decks, Spec Ads; for Filmmakers: Storyboards, AI Shorts, Lookbooks, Reference Boards; for Marketers: LCM Creatives, Ad Variants, Animated Statics, Localized Copy; for E-commerce: Pack Shots, On-Model Imagery, Lifestyle Heroes, PDP Variants; for GTM: Event Graphics, Conference Posters, Sales Decks, Blog Heroes) with a bold two-sentence headline and a short paragraph. Write fictional equivalents in the same spirit: agencies win the pitch and run the campaign from one canvas; filmmakers tune multimodal nodes until the frame matches; marketers get the hero shot in minutes and the variant cascade in an afternoon, localized and brand-checked; e-commerce replaces a three-week shoot with an afternoon of pack shots and on-model imagery; growth teams skip the design ticket without learning a tool or writing a prompt. Present the five as selectable tabs on desktop with one large panel visible, and as stacked accordion rows on mobile. A small repeated brand tag sits on each panel. Panel transition timing was not recorded beyond the tag and highlight motions in the table.

## Pricing
A section headed "Our Pricing" with two segmented controls: Individual / Team, and Monthly / Annual, the Annual option noting a saving. Prices animate as rolling digits when toggles change. Individual tiers: Creator, Growth, and Professional. Team shows a Team tier priced per seat with a seat stepper (minus, count, plus, minimum two seats) and a pooled-credits summary line, plus an Enterprise tier with custom pricing and a Talk to sales action.

Each card contains: tier name, a one-line positioning sentence, large price with a struck-through list price, a per-month caption, a save badge, a billing note in the pattern "Billed annually, or [higher price] billed monthly", a credits line in the pattern "[credits] credits/mo ≈ [images] images or [videos] videos", a Features list with check marks, and a full-width start button. Use invented figures in the same shape: a low double-digit entry tier, a mid tier roughly two and a half times it, a professional tier roughly double again, and per-seat team pricing between entry and mid. Professional adds a "Choose your monthly credits" selector with three credit bundles. Feature lists escalate: access to all models, unlimited agent usage, import custom voices, then agent skills allowances, chat-agent access, AI search, and prompt enhancement, ending with "And more…". Enterprise lists custom credits, volume discounts, unlimited seats, priority queue, real-time support, and a dedicated chat channel. One card is visually emphasised with an orange-tinted border and a slow breathing glow. Toggling billing updates every price, badge, and note together; digit-roll timing was not recorded.

## FAQ
A section headed "Frequently asked questions" with an accordion of eight questions, written fictionally but covering the same ground: what the product is (a node-based creative canvas for image, video, and audio where edges pass output between nodes and the assistant wires the graph); what a node-based canvas means versus a chat thread; what work it suits best; how AI video generation works from prompt or image with first/last frame guidance and a built-in editor; whether it is free (free to sign up and explore, generation uses paid credits); which model families are supported (describe categories and fictional model names only); who owns created content and commercial use; and how it differs from single-model tools. One answer open at a time, chevron rotates, height animates with the accordion timing in the table. Answers are two to four sentences of calm explanatory copy.

## Newsletter and footer
A closing band headed "Don't miss out" with one line inviting an email address for news and updates, an email input, and a subscribe button; on submit show an inline thank-you message without navigating. Below, a footer with the wordmark and four link columns: Product (Web app, Desktop app, Models, Docs, API and CLI, AI image generator, AI video generator, AI photo editor, AI video editor), Solutions (Marketers, E-commerce, Filmmakers, Branding, Creators), Plans (Pricing, Enterprise), and Company (About, Blog, Manifesto, Brand, Contact, Careers), a status line reading "Status: Up" with a green dot in words, and a legal row with a fictional copyright line, Terms of Service, Privacy Policy, Safety, and Cookie Preferences as plain text links, plus a final Start for free button. All footer links point to .example addresses.

## §8A Motion Table
Evidence priority used: rendered capture first, then measured stylesheet values, then script literals; anything else is marked not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration |
|---|---|---|---|
| Page load / tile enters | Hero media tiles | Opacity fade-in of each placeholder tile | 1000ms |
| Ambient loop | Orange blurred glow behind hero wall | Slow opacity/scale breathing of the blurred shape | 5000ms |
| Ambient loop | Hero grain overlay | Stepped noise texture cycling | 3000ms |
| Headline rotation | Highlighted rotating words | Cycling highlight marks cross-fading in place | 4000ms |
| State change | Butter-yellow use-case tags | Tag background/opacity settle | 600ms |
| State change | Highlight word chips | Chip background/opacity settle | 300ms |
| Hover / focus | Button label overlay | Label layer opacity cross-fade | 350ms |
| Hover | Primary header button | Background colour transition | 200ms |
| Hover / press | Small round icon button | Background colour transition | 300ms |
| Load | Canvas visual | Canvas opacity fade-in once loaded | 300ms |
| Ambient loop | Emphasised pricing card | Border/glow breathing | 3500ms |
| Toggle change | Pricing form fields region | Opacity/transform settle of fields | 200ms |
| Ambient | Glow frame behind a panel | Soft frame fade | 450ms |
| FAQ open/close | Accordion panel | Height expand/collapse, measured in stylesheet | 300ms |
| Generic UI | Small controls using the default transition | Colour/opacity easing, measured in stylesheet | 150ms |
| Scroll reveal | Section headings and cards | Fade/rise on entry | not recorded |
| Hover | Media tiles and case-study cards | Lift and shadow deepen | not recorded |
| Toggle | Monthly/Annual and Individual/Team price digits | Rolling digit change | not recorded |
| Tab switch | Solution panels and example graphs | Panel cross-fade | not recorded |
| Menu | Mobile navigation panel | Open/close | not recorded |
| Marquee | Logo wall drift | Horizontal drift, pauses on hover | not recorded |
| Wire | Connector glow travelling along graph edges | Glow travel along path | not recorded |

Loops must pause or become static under prefers-reduced-motion. No motion may block reading: text is fully legible before, during, and after every animation.

## Responsive
Both a wide desktop viewport (1440×900) and a narrow phone viewport (390×844) were observed. On desktop: centred column, five-item centre nav, masonry hero wall of many columns, three case-study cards in a row, solution tabs with one wide panel, pricing cards in a row with the emphasised card raised, FAQ in a single centred column, footer columns side by side. On phone: announcement bar wraps to two lines, nav collapses to a menu button, hero wall reduces to two columns with fewer visible tiles, headline stacks with highlight tags wrapping, buttons go full width, case studies and pricing cards stack vertically, solution panels become accordions, the seat stepper stays tappable at a minimum 44px target, and footer columns stack two-up then one-up. Intermediate tablet widths were not separately verified; interpolate sensibly between the two observed layouts using fluid grids and a breakpoint near tablet portrait, and never allow horizontal scrolling at any width.

## What does not exist
There is no cookie or consent banner, no exit-intent popup, no chat widget, no video autoplay with sound, no real customer logo, photograph, or testimonial, no real model name, no login form on this page (Sign In is a link only), no checkout, and no dark-mode toggle. Do not add any of these. There is also no separate mobile app banner and no sticky bottom call-to-action bar; the sticky header alone carries conversion on scroll.

## Build
Build one self-contained page with semantic landmarks: header, nav, main with labelled sections, and footer. Use CSS grid for the hero wall, case studies, pricing, and footer; flexbox for header, tags, and controls. Implement the billing and audience toggles, seat stepper, solution tabs/accordion, example-graph switcher, FAQ accordion, mobile menu, and newsletter inline confirmation in vanilla script with no framework requirement. Placeholder boxes are divs with role="img" and an aria-label matching their caption. Keep the whole page usable with script disabled except for toggles and accordions, which degrade to showing all content. Contact and link targets use .example addresses only, for example https://canvasforge.example/start and hello@canvasforge.example.

## Verify
Check at 1440×900 and 390×844: headline and both hero buttons visible without overlap; hero wall tiles all labelled; no horizontal scroll; header collapses correctly on phone; pricing toggle updates every price, badge, and billing note; seat stepper respects the two-seat minimum and updates the pooled total; FAQ opens one answer at a time with correct aria-expanded; solution tabs and graph switcher are keyboard operable; reduced-motion disables loops; only the seven permitted hex values appear in the stylesheet; no real brand, person, company, or model name appears anywhere; no cookie banner exists; every link uses a .example address. Confirm each motion in the table runs at its stated duration and that nothing marked not recorded is described with an invented timing anywhere in the build.
