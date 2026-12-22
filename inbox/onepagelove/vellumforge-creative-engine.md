---
title: Vellumforge — Creative Engine for Teams and Agents
sourceUrl: https://www.abyssale.com/
siteType: SaaS
author: tole
tags: saas, creative-automation, landing-page, templates, ai-tools
---

# Vellumforge — Creative Engine for Teams and Agents

## Role

Senior front-end engineer building one marketing homepage for a fictional creative-automation platform, for design, marketing, and operations teams. Confident, dense with working-looking product scenes, precise in layout, colour, type, and motion. One self-contained page; no working editor, account system, generation service, or back end. Every scene is a labelled placeholder composition of HTML, CSS shapes, text, and inline icons — never a copied screenshot or hot-linked image.

## Goal

Within the first screen a visitor understands that one locked template produces every size, language, store variant, and channel format without breaking brand rules. The page proves it in order: six use-case scenes, three ways to create, four ways to generate, stories with before-and-after times, image tools, a speed claim, team controls, reviews, integrations, questions, and a final trial call to action. Primary action: start a free trial. Secondary: book a demo. Direct, practical tone, short benefit headings, concrete fictional numbers.

## Rules

- Only the fictional brand, customers, examples, and integrations in this specification. No real company, product, review-site, design-tool, automation-tool, or assistant names anywhere.
- Domains are `.example` only, for example `hello@vellumforge.example`, `https://vellumforge.example/pricing`.
- Media are labelled placeholder boxes and CSS-built scenes stating what they represent. No stock photography, no unlabelled grey rectangles, no copied screenshots.
- No cookie banner, consent UI, loader, spinner, skeleton, or progress bar.
- Keyboard usable: visible focus, real tab/carousel buttons, accessible disclosures, labelled scenes.
- Reduced motion stops loops, autoplay, and film autoplay; content stays readable.
- Motion-table timings are the contract. “Not recorded” means do not invent a duration.
- Ruled editorial grid: hairlines, square registration marks at selected intersections, generous padding, 1280px maximum width, 48px side padding wide, 32px below 1000px, 16px phone gutters.

# Replica Specification

## §1 Palette and type

Use at most these seven measured colours as literal values; describe every other tint in words and derive it by mixing or by opacity.

- Deep forest ink `#062023` — primary text on light grounds, dark section text, footer ground family.
- Forest `#0A363A` — hero and trust-strip ground, primary dark panels, final-section text.
- Mint `#68FFAD` — primary call-to-action fill, final call-to-action ground, selection outlines, active accents.
- Lemon `#FFF267` — one warm highlight family inside product scenes and rating or badge moments.
- Amber `#FF8E35` — the agent cursor and small warm accents inside scenes.
- Aubergine `#57044B` — one deep plum scene family for contrast cards and generated-ad examples.
- White `#FFFFFF` — light section ground, card ground, text on forest.

Supporting tints in words only: pale ghost green-grey hover fill, mid slate secondary text, soft grey-green hairlines on light, translucent white hairlines on forest, near-black app charcoal editor chrome, soft pink human cursor, sky and deep violet scene accents, evergreen print accents. Scene cards may each adopt one saturated family while page chrome stays forest, mint, white, and ink.

Type by character, not named family: compact geometric display sans for headings, regular weight, tight tracking, balanced wrapping — hero about 64px to 100px, section headings about 40px to 72px, final heading about 48px to 112px at line-height near 0.98. Neutral humanist sans body at 15px to 18px, ledes 18px over 28px. Monospace 11px to 13px for labels, dimensions, file names, counters, trial notes. Buttons semibold 15px, tight tracking. Stat numbers display-size.

Shape language: buttons and small controls use an 8px radius; cards use 6px to 12px; large panels and the dropdown shell use 16px; pills and circular arrow buttons are fully round. Shadows are deep, soft, and offset downward, used mainly under lifted scene cards and the navigation dropdown. Borders are 1px hairlines, with 1.5px borders on outlined buttons and circular controls.

## §2 Sticky navigation with morphing dropdown

Sticky bar, translucent white, saturating backdrop blur, transparent bottom hairline appearing after a few pixels of scroll. Left: Vellumforge wordmark with small square mint mark. Centre-left: Product, Solutions, Integrations, Resources triggers with chevrons. Right: quiet “Sign in”, mint “Get started”. Narrow screens collapse triggers behind a burger with actions stacked in the opened menu.

Hover or focus opens one shared dropdown shell, not four menus: white, 16px radius, hairline border, deep soft shadow under the bar. Panels crossfade with slight blur and horizontal shift while the shell animates width and height to the active panel — one morphing surface. A translucent pill slides behind the active trigger. Short close delay prevents flicker.

Fictional grouped panels. Product: Create on brand (Design Editor, AI tools, Brand kit, Approvals and versions), Generate from (A spreadsheet, A form, Your code, A URL, An AI agent), Deliver as (Images, Animated banners, Video, Print and PDF), All features row, highlighted agent card marked New. Solutions: By team, By industry, By use case groups as in the footer, a “9 days to 20 min” story card, Enterprise row. Integrations: Automation (Sheetlink, Flowboard, Relaydesk, Tablebase), Plugins (Framecraft, Pixelpress), All integrations, developer and agent cards. Resources: Learn, Build, Help center, changelog note, two fictional article cards. Items: bordered icon tile, semibold label, one-line description; hover fills ghost, tile fills mint and rotates slightly.

## §3 Hero — headline with collaborator cursors and product film

Forest ground, subtle dithered texture from CSS gradients, translucent-white hairlines, registration marks, centred content. Headline over two lines: “The on-brand creative engine” / “for teams and agents.” The words “on-brand” and “agents.” carry editor selection frames: thin mint or amber outline, four square corner handles, tiny monospace layer labels (“txt.headline”, “txt.headline · via agent”), and collaborator cursors with name tags — pink “Maya · Design”, amber “Agent · Vellumforge”. Frames are decorative, hidden from assistive technology.

Centred lede: “Vellumforge is the creative automation platform where you design once and produce everywhere. Your team, your product and your AI agents generate every format, market and channel from the same template, without ever breaking the brand.” Mint “Start your free trial” and outlined light “Book a demo” buttons, wrapping on phones, then “14-day trial · no credit card” with duration emphasised.

Below, a 16 by 9 product-film frame at content width, rounded, hairline border, labelled placeholder poster “Placeholder: product film poster, 1280 by 720” showing a CSS editor scene: template canvas, feeding data table, generated formats fanning out. Corner circular pause/play button toggling its accessible label. Any real video is muted, looping, inline, local placeholder source only, never autoplays under reduced motion, never plays sound; poster shows until it can play.

## §4 Trust strip

On forest under the hero, centred: “Trusted by marketing teams worldwide”, star row with “rated 4.8” and a fictional review-source label, then fictional wordmarks as styled text — Northwind Retail, Harbor and Finch, Lumenleaf, Trailpace, Casa Verde Hotels, Brightcart — white at reduced opacity, six across on desktop wrapping to two or three on phones. One cell at a time may cycle, blurring/shrinking/rising out as another blurs in from larger and lower; pauses off-screen, in background tabs, and under reduced motion. No real logos.

## §5 Use cases — six tabbed product scenes

A light section headed “Everything you need to produce on-brand visuals, from one template.” with a lede: “Social ads, product feeds, print, franchises, localization and animated display: pick one to see it run.” Below, a tab row of six pill or underlined tabs: Social ads, Product feeds, Print and OOH, Franchises, Localization, and Animated display. One scene shows at a time in a large ruled panel; the active tab is clearly marked, tabs are real buttons with arrow-key support, and the scene auto-advances on a six-second cycle that pauses on hover, focus, off-screen, and reduced motion. Each scene pairs an animated CSS product illustration on one side with an eyebrow, a heading, two sentences, and a text link with an arrow on the other. Scene illustrations loop on long timelines, roughly nine to fifteen seconds, with elements fading, sliding, typing, and pressing in sequence; they are decorative and must not block reading the copy.

The six scenes, fictional examples throughout: 1) Social ads — “Ask your AI agent for the ads.” Three serum ad formats (1080 by 1920, 1080 by 1080, 1080 by 1350) for “Lumenleaf Vitamin C Serum — Bottled sunshine. 20% off” beside a chat panel: “8 rows”, “Done: 24 image files, the 8 rows in three sizes.” Link “Explore social ad creative”. 2) Product feeds — “A visual for every product.” Three trail-shoe cards, a background-removal wipe, a request panel. Link “See it for e-commerce”. 3) Print and OOH — “One print-ready PDF per store.” Four-row store table, four poster placeholders, “4 print-ready PDFs” chip. Link “Explore print ads”. 4) Franchises — “Local offers, brand intact.” Three cafe menu boards with different cities and prices, a generated-link panel with copy button, “Updated” chip. Link “See it for franchises”. 5) Localization — “Every market from one template.” Travel ads in four languages including one right-to-left example, eight-row batch table, language picker. Link “Explore ad localization”. 6) Animated display — “Animated banners in every size.” Editor canvas, layer list, 300 by 250 and 728 by 90 format chips, export chips. Link “Explore programmatic ads”. Each scene's copy is two sentences explaining the workflow in the heading's terms.

## §6 Create — design it, import it, prompt it

Headed “Design your template, import it, or let AI build it.”, lede “A template is a reusable, multi-format design. However you build it, you get the same editable template.” Three cards in a row, stacking on phones, each with heading, one-line description, animated scene on its own saturated ground, hover lift with mint outline. “Design it.” — multi-format canvas: editor window, format list (square 1:1, story 9:16, banner 1.91:1), layer list, travel ad in three crops with dimensions. “Import it.” — bring a design or structured-data file: armchair ad arriving from an import panel, “Design · editable” and file-type chips. “Prompt it.” — describe it and let AI draft it: chat asking for a peach-tea ad in every format, progress lines, success line, resulting ad with bonus-points badge.

## §7 Generate — form, sheet, API, agent

Headed “Then generate visuals at scale from a form, a sheet, the API or your AI agent.”, lede “Anyone can generate from a template, but they only change what you opened for editing.”, trial/demo actions repeated. Four panels, two by two on desktop, one column on phones, each heading, one line, looping scene. “Fill a form.” — change text, get every format in one click: form fields, format chips, self-pressing generate button, fictional electric-car ad in three formats. “Fill a sheet.” — one row per visual, every language: language/headline table, four auto-fit poster variants. “Call the API.” — every new product or price rendered automatically: request/response panel with fictional fields, “200 · ready” chip, three snack-bar cards. “Just ask.” — agent generates from your templates: two-turn chat creating then resizing a sleep-product ad in story, landscape, square. Code-like text uses fictional fields and `.example` addresses only.

## §8 Customer stories carousel

A section headed “See how marketing teams cut campaign production from days to minutes.” A horizontal track of five story cards with previous/next circular arrows and a counter such as “01 / 05”; arrows scroll by one card width, smoothly unless reduced motion, and the track also supports drag or native horizontal scroll without trapping vertical scroll. Each card: category eyebrow, short quote, large before-to-after time pair, one-line explanation, fictional name and role, “Read the story” link. Stories: Marketplace, “An interface that directly generates all the formats.”, 9 days to 20 min, 360 banners, 15 formats, 8 languages; Food franchise, “No developer needed, no design skills required — it just works.”, 5 min to 30 s per screen, 100+ restaurants; E-commerce, “Just one or two calls were enough to understand our needs.”, 1 week to minutes, 2,000 to 3,000 product images a day; Mobility, “We cut our creative production time dramatically.”, days to minutes, multi-city campaigns; Professional network, “Each personalized visual shared creates a new opportunity for organic growth.”, 650 shares to 2,000+ signups. Closing row: “Your results could be the next variation.” with “Read every customer story.” Cards lift and tilt slightly on hover, mint outline fades in, circular arrow rotates toward the diagonal.

## §8A Motion Table

Reconciliation: rendered evidence first, then measured stylesheet, then script literals, then live impression. Long scene loops are genuine illustration, not loading. Consent, loader, spinner, skeleton, progress, and zero-duration artifacts are excluded and not to be built. “Not recorded” means no trustworthy duration was measured; do not invent one.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero dither canvas | Dotted texture layer fades in over the forest ground | 600ms | ease | Rendered animation evidence, both viewports |
| Page load and loop | Hero selection frames and collaborator cursors | Frames and name tags hold around the two headline phrases; cursors rest at the frame corners | not recorded | not recorded | Stylesheet structure; no trustworthy loop duration isolated |
| Page load, autoplay | Hero product film | Muted looping film over a poster, with pause/play toggle | not recorded | linear playback | Markup behaviour; film length not recorded |
| Scroll past a few pixels | Sticky navigation | Bottom hairline fades in; bar keeps translucent blur | 200ms | default ease | Measured stylesheet transition on border colour |
| Hover or focus a menu trigger | Dropdown shell | Shell opens under the bar; width and height morph to the active panel | 380ms | cubic-bezier(.2,.8,.2,1) | Measured stylesheet transition |
| Switch menu trigger | Dropdown panels | Outgoing panel fades, blurs, and shifts; incoming panel unblurs into place with a short delay | 220ms out, 300ms in after 60ms delay | default ease, transform on cubic-bezier(.2,.8,.2,1) | Measured stylesheet transition |
| Hover or focus a menu trigger | Sliding pill behind trigger | Pill slides and resizes behind the active label while fading in | 320ms slide and resize, 200ms fade | cubic-bezier(.2,.8,.2,1) | Measured stylesheet transition |
| Pointer leaves navigation | Dropdown shell | Menu closes after a short grace delay | 180ms delay, close fade 200ms | ease | Script literal for the delay; stylesheet for the fade |
| Hover a menu item | Item icon tile | Tile fills mint and rotates slightly; row fills ghost tint | 150ms fill, 200ms rotate | default ease | Measured stylesheet transition |
| Hover any primary button | Button | Lifts 1px and brightens slightly | 150ms | ease | Measured stylesheet transition |
| In view, cycling | Trust-strip wordmark cell | One wordmark blurs, shrinks, and rises out; another blurs in from larger and lower | 450ms fade and blur, 600ms transform | cubic-bezier(.4,0,.2,1) fade/blur, cubic-bezier(.2,.9,.25,1.15) transform | Rendered animation evidence, both viewports |
| Auto-advance, six-second cycle | Use-case tabs and scenes | Active scene swaps to the next of six; pauses on hover, focus, off-screen, reduced motion | 6000ms cycle | not recorded for the crossfade | Script literal for the cycle |
| Loop while scene is active | Use-case and feature scene illustrations | Chat lines type, cursors travel and press, cards fade and slide in sequence, tags appear and clear | 3400ms, 7000ms, 9000ms, 10000ms, and 14000ms loops rendered; stylesheet declares further long loops | cubic-bezier(.2,.8,.2,1), linear, and steps for typing | Rendered animation evidence reconciled with measured stylesheet keyframes |
| Loop in scene | Typing caret | Caret blinks in hard steps | 1000ms | steps(2) | Measured stylesheet keyframe animation |
| Loop in scene | Generate or press button | Button scales down briefly at the press moment inside its long loop | within a 10000ms loop, press near the start | default ease | Measured stylesheet keyframe animation |
| Loop in scene | Loading-style dot inside a scene panel | A mint dot travels and fades as part of the illustrated workflow, not a page loader | 3000ms | cubic-bezier(.2,.8,.2,1) | Measured stylesheet keyframe animation |
| Hover a create or story card | Card and its outline | Card lifts 6px to 10px, story cards tilt slightly, mint outline fades in | 350ms lift, 250ms outline | cubic-bezier(.2,.8,.2,1) for lift | Measured stylesheet transition |
| Hover a story card | Circular arrow button | Arrow rotates toward the diagonal | 250ms | default ease | Measured stylesheet transition |
| Click story arrows | Stories track | Track scrolls by one card width; counter updates | not recorded | smooth scrolling, instant under reduced motion | Script behaviour; scroll duration is browser-controlled |
| Hover an integration tile | Tile logo and name | Logo scales up slightly; name fades and rises in; tile fills ghost tint | 250ms logo, 200ms name and fill | ease for logo, default ease otherwise | Measured stylesheet transition |
| Hover an integration card | Card arrow | Arrow moves diagonally up-right | 200ms | default ease | Measured stylesheet transition |
| Autoplay carousel | Review cards | Track advances one card and loops; active dot fills as a timer; pauses on hover, focus, off-screen, reduced motion | 4000ms cycle | not recorded for the slide | Script literal for the cycle |
| Click a question | FAQ disclosure | One answer opens at a time; opening one closes the others | not recorded | not recorded | Native disclosure behaviour; no measured height animation |
| Scroll into view | Section bands | Off-screen band animations pause; bands near the viewport run | not recorded | not applicable | Script behaviour with an observation margin |
| Reduced motion preferred | Whole page | Looping animation and transitions are removed or paused; carousels stop autoplaying; film does not autoplay | not applicable | not applicable | Measured stylesheet media queries and script checks |

## §9 AI image tools

Headed “Generate and edit visuals with AI, without paying for another subscription.” with trial and explore links. Comparison strip: “Without Vellumforge · multiple subscriptions” (image generator, background remover, image expander, upscaler — each “separate login” with fictional monthly price) against “Included” checklist (generate images, remove backgrounds, expand to every format, upscale, “One credit balance”). Four cards: “Generate images” (product shots, scenes, backgrounds from a prompt inside the template); “Remove backgrounds” (cut out products and people on every variation); “Expand images” (extend a photo to every format without cropping the subject); “One credit balance” (same credits for every model, admins choose allowed models). Small looping scene or labelled placeholder per card, such as a background-removal wipe.

## §10 Speed claim

A compact stat section headed “Produce marketing visuals up to 10x faster than by hand.” with the two calls to action. A simple comparison visual: a long bar labelled “By hand — 5 min” against a short mint bar labelled “With Vellumforge — 30 s”, captioned “Time per in-store screen visual, provided by a fictional restaurant group with 100+ locations.” Bars are static or grow once when scrolled into view; if grown, the duration is not recorded and must not be presented as measured. Keep the numbers exactly as fictional illustration, not as a guarantee.

## §11 Platform controls

Headed “One creative automation platform for your whole team, from design to approval.” with a “See all features” link. Five panels in an asymmetric ruled grid sharing hairline dividers, quiet ghost hover fills: “Save an AI action once and run it on every variation.” (summer-drop template, four saved actions, variations summary); “Lock fonts, colors and logos in one brand kit.” (presets, locked chips described in words); “Organize templates by client, market or campaign.” (project list, create-project row); “Send any template for approval, clients included.” (approve, comment, decline rows, fictional names); “Choose which AI models your team can use.” (admin list, enabled counts, default badge, fictional model names).

## §12 Reviews

Headed “Recognized by reviewers. Loved by our users.” Three fictional rating summaries — 4.5 from 32 reviews, 4.8 from 38, 4.3 from 24 — with star rows. Carousel of six short fictional reviews with name and role, auto-advancing every four seconds, arrows and dots, active dot filling as a timer, pausing on hover, focus, off-screen, and reduced motion. Reviews praise time savings, brand consistency, ease of use, spreadsheet speed, and support, in original fictional wording.

## §13 Integrations

Headed “Connect Vellumforge to the tools your data lives in.”, lede “Vellumforge reads your data where it lives and sends every variation back to where it is used.”, “See all integrations” link. Ruled tile grid of fictional names — Sheetlink, Flowboard, Relaydesk, Tablebase, Framecraft, Pixelpress — geometric placeholder marks, name revealing on hover, ghost fill. Two wide cards: “Build with the API” (any template, every format, from code, one key header, one request) and “Drive it from your AI” (agent server, plain-language requests), arrows moving diagonally on hover. No real names, logos, or endpoints; any address is `https://api.vellumforge.example`.

## §14 Frequently asked questions

Two columns: left, heading “Frequently asked questions”, a note that answers come from pricing, product, and developer documentation, and “Didn't find your answer? Book a demo”; right, seven disclosures, one open at a time, hairline borders, rotating plus or chevron, full keyboard support. Questions with fictional answers: What is Vellumforge? (one template generates images, animations, video, banners, print files); How many visuals can it produce? (a hundred a month to millions, on brand); How much does it cost? (fictional starter and pro per-seat tiers, monthly and annual); Is there a free trial? (14 days, no credit card, every feature, stated credit allowances and download limit); Does it have an API? (structured-data templates, on-demand or batch rendering, webhooks, software kits, key header at a `.example` address); Can AI agents use it? (agent server browsing templates and generating files from a conversation); Which tools does it connect to? (the fictional tools in §13).

## §15 Final call to action

A full-width mint section with a dotted texture, centred. Heading in forest at display size: “Your next campaign is one template away.” Lede: “Your designers, your marketers, your product and your AI agents, producing on brand from day one.” Two buttons: a forest filled “Start your free trial” and an outlined “Book a demo”. Far below, a small monospace trial note: “14-day free trial · no credit card required”. Generous vertical padding, about 160px above and 150px below on desktop, reduced on phones. Registration marks and hairlines continue the ruled grid in forest tints.

## §16 Footer

Forest ground, translucent white hairlines. Top: mint Vellumforge wordmark left, labelled social placeholder icons right linking to `.example` addresses, turning mint on hover. Quick links: Pricing, Request a Demo, Changelog, Try for free. Hairline, then five columns — Product, Solutions, Integrations, Use cases, Resources and Company — carrying the same fictional labels as the navigation panels, with small Popular or New badges where noted there. Bottom row: “© 2026 Vellumforge — All rights reserved”, “Made with care by a fictional team”, Terms of Service, Privacy Policy, Legal Notice, all `.example` links. Hover underlines with a small offset and turns mint.

## Responsive

Main break 1060px, padding tightens at 1000px, phone break 700px, small adjustments near 640/560/520/480/360px. Above 1060px: one-row navigation, side-by-side scenes, three create columns, two generate columns, about three story cards across, asymmetric platform grid, two-column FAQ, five footer columns. 701px to 1060px: two-column grids, about two cards across, smaller hero, dropdown constrained to viewport. At 700px and below: burger navigation, stacked centred hero, 16 by 9 film, horizontally scrolling tabs, scenes stack illustration above copy, one-column cards, one story card with peek of next, two-to-three integration columns, stacked FAQ, wrapping final heading, footer two then one column. Touch targets at least 40px, no horizontal page scroll, carousels scroll only in their tracks, hover reveals also appear on focus and are never required on touch.

## What does not exist

- No cookie banner or consent UI; no loader, spinner, skeleton, or progress bar.
- No real editor, account, sign-in, checkout, pricing page, blog, documentation, or generation service; links are `.example` placeholders.
- No real logos, review badges, integration marks, assistant names, or screenshots.
- No pricing calculator, live chat, newsletter form, search overlay, language switcher, or dark-mode toggle.
- No autoplay sound or audio video; no infinite scroll — the page ends at the footer.

## Build

Single page, semantic landmarks: header, main with one section per numbered part, footer. CSS custom properties for the seven colours, content width, side padding, and shared easing cubic-bezier(.2,.8,.2,1). Ruled grid from hairline borders and positioned registration marks, not images. Scenes built from nested elements, text, and inline SVG icons; label each scene region or hide purely decorative loops while adjacent copy stays complete. Dependency-free script modules: dropdown with morphing shell, pill, hover intent, focus, Escape, close delay; burger menu; tabs with keyboard support and pausing six-second auto-advance; stories arrows and counter; reviews four-second autoplay with dots, arrows, and pause rules; one-open FAQ; pausing wordmark cycling; film pause/play; intersection observer pausing off-screen band animation. With script disabled the page stays readable: first tab scene shows, carousels scroll natively, disclosures open.

## Verify

- First screen, desktop and phone: forest hero, headline frames and cursors, lede, two calls to action, trial note, film frame, no overlap or horizontal scroll.
- Navigation by hover, focus, touch: shell morphs, pill slides, Escape closes, focus returns.
- Six tabs by click and arrow keys: six-second advance pauses on hover/focus; copy matches tab.
- Hovers match motion-table timings with no layout shift; story/review arrows, dots, counters, and pause rules work; reduced motion stops autoplay, loops, and film.
- FAQ: one open at a time, keyboard works. No real brands, real domains, non-`.example` addresses, consent UI, loader, or unlabelled placeholder.
- Resize 1280/1060/1000/700/480/360px: grids collapse as specified, tabs scroll internally, footer legible.
