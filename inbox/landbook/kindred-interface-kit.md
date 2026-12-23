---
title: Kindred Kit
sourceUrl: https://flintsystem.design/
siteType: Tech & SaaS
author: tole
tags: interface-kit, component-library, dark-landing, pricing, faq-accordion
---

# Kindred Kit

## Role

You are a front-end developer building a one-page marketing site for Kindred Kit, a fictional ready-made interface component library sold as a single downloadable canvas file. It is a product landing page, not a working editor: no account, checkout, playground, or second page. In order, the page contains: a slim pale announcement bar with a launch message and a "Buy now" link; a dark header with a small geometric wordmark, three navigation links (Components, Pricing, FAQs), a "Preview in Northcanvas" link and a pale "Buy now" button, plus a mobile menu button that opens a full-screen overlay menu; a hero with a very large two-line headline whose second line rotates through four animated phrases, a supporting paragraph, two calls to action, and a scattered collage of eight small interface-card placeholder panels below; a four-column row of short credibility statements; a Foundations section with four selectable feature rows (semantic variables, colour, typography, effects) beside a large preview panel; a light-and-dark-modes section with a wide photographic placeholder band and two overlapping mode panels; an Assets section with five asset cards (icons, flags, payment marks, brand marks, cursors); a Components section listing thirty-eight component names in a dense grid with preview and buy buttons; an "everything included" section with fifteen feature rows; a Pricing section with three one-time-payment licence cards (Solo, Team, Unlimited); a "who it is for" section with six audience cards; an FAQ accordion of nine questions; a newsletter subscribe block with a success state; and a dark footer with navigation, social links, legal links and a non-affiliation note. All copy, figures and prices here are fictional. Links are inert anchors or .example addresses. Add nothing beyond this specification.

## Goal

One page that feels like a precise product instrument: near-black ground, dark cards, off-white type, one indigo accent, dashed dividers, faint dotted hero grid. Clean grotesque sans, tight-tracked at display sizes. The hero headline performs a small choreographed loop — a selection box with corner handles and two coloured collaborator cursors, a shimmering phrase with a spinning gradient orb, words cascading in, and a struck-through word — while the rest of the page stays calm, with quick 150ms hover fades and a smooth FAQ accordion. Where a duration is not recorded in §8A, do not invent one. Imagery is represented by labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Build exactly one page with the sections listed in the Role, in that order. Do not add a blog, documentation pages, a checkout, a login, or a component detail view.
- Use only the seven measured hex colours in §1. Every other colour need (success, warning, danger, cursor pink, cursor teal) is described in words and mixed from the palette or left as a plain named colour word in a placeholder label.
- Type is described by character only: a neutral grotesque sans with tight display tracking. Do not name or load any proprietary typeface.
- All imagery is a labelled placeholder box with a dashed or hairline border and a short caption naming what belongs there, for example "Placeholder: calendar card". Never embed photographs, icon fonts, or external assets.
- Links point to in-page anchors or addresses ending in .example, for example hello@kindredkit.example. Never use a real domain.
- Motion timings come only from §8A. Anything marked "not recorded" must be implemented without a claimed duration, or left static.
- Respect prefers-reduced-motion: disable the headline phrase rotation, marquee, shimmer, orb spin and cursor float, and show the first headline phrase statically.
- The announcement bar, header, buttons and accordion must be fully keyboard reachable, with visible focus rings in the indigo accent.
- No consent banner, no pop-up, no chat widget, no autoplaying media, and no tracking scripts.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours only:

- Page ground, near-black: #111111
- Card and panel surface, dark charcoal: #191919
- Raised surface, borders and subtle fills, mid charcoal: #2a2a2a
- Primary text, off-white: #eeeeee
- Secondary text, mid grey: #b4b4b4
- Accent, saturated indigo (links, focus, selection box, active states): #5472e4
- Inverse surface and on-accent text, white: #ffffff

The announcement bar and primary "Buy now" buttons invert the scheme: white ground, near-black text. Dividers are 1px dashed mid-charcoal lines; cards have hairline borders and soft low shadows. Success, warning and danger use words and coloured dots described in words (green, amber, red), never extra hex values.

Type character: one neutral grotesque sans family for everything, regular and medium weights, tight letter-spacing on headings and display text, default spacing on body and labels. Measured size scale: labels 12px, 13px, 14px and 16px; body 13px, 14px, 16px and 18px; headings 18px, 20px, 24px, 28px and 32px; display 40px, 48px and 64px. The hero headline uses the largest display step on desktop and drops to the 32px heading step on small screens. Line heights are generous for body copy (about 1.5) and tight for display (about 1.1). Eyebrow labels above section headings are small, medium weight, and coloured with the indigo accent or secondary grey.

Spacing follows an 8px-based scale (4 to 96px steps). Radii: 4px handles and tags, 6px small controls, 8px buttons and inputs, 12px inner cards, 16px large cards, 24px biggest panels, fully round pills and orb. Content caps at about 1280px, centred, 16px side padding on small screens.

## Announcement bar and header

A 40px-tall white bar across the very top carries a small geometric logo mark, the sentence "Kindred Kit is now live — get a lifetime licence at an introductory price for a limited time" in near-black 14px text, and a "Buy now" link. On desktop the message sits centred and static. On screens up to 767px wide the bar becomes a marquee: the message block repeats and the track translates from 0 to -50% over 22000ms, linear, infinite, pausing on hover.

Below it, the header is a dark bar with a 1px bottom border: wordmark left; Components, Pricing, FAQs and "Preview in Northcanvas" links plus a white pill "Buy now" button right, 14px medium, 150ms hover fades. On small screens links collapse behind a menu button opening a full-screen overlay (links stacked large, close button, Escape-to-close, body scroll locked). Overlay timing is not recorded; use an instant or short fade without claiming a measured duration.

## Hero

The hero is centred, 80px vertical padding on desktop and 40px on small screens, dashed side hairlines, and a faint dotted grid behind the top half (1px dots, 12px grid, fading out by about 55% height).

The headline is two lines at display size. Line one is static: "The interface kit". Line two rotates through four phrases, each held for about 4500ms after the first, which is held about 5000ms, with a 350ms exit between phrases (see §8A):

1. "made to be customized" — the word "customized" is wrapped in an indigo-tinted selection box with four 8px square corner handles, and two collaborator cursor arrows, one pink at the upper right and one teal mirrored at the lower left, drift around it.
2. "optimized for AI" — a shimmer bar sweeps across the phrase twice and a small round gradient orb appears at its upper right, spinning and gently breathing.
3. "architected to scale" — the three words cascade in one after another, the last word un-blurring as it lands.
4. "without the bloat" — the words cascade in and a 3px strike line draws through "bloat".

Below the headline, an 18px secondary-grey paragraph: "Kindred Kit gives you the foundation that usually takes months to get right — a carefully architected canvas file built to be customized, scaled, and handed off to engineers or AI tools without headaches." Then two buttons side by side: an outlined "Preview in Northcanvas" button and a white "Buy now" button, both 8px radius with 150ms hover fades.

Under the buttons, a scattered collage of eight interface-card placeholder panels at varied widths and offsets, each captioned: "Placeholder: calendar card", "Placeholder: user header card", "Placeholder: user menu card", "Placeholder: profile card", "Placeholder: payment form card", "Placeholder: transactions card", "Placeholder: integrations card" and "Placeholder: social post card". The collage cards drop in once on load with a slight overshoot (see §8A). On small screens the collage stacks into fewer columns; the exact column count at intermediate widths is not recorded.

## Credibility row

Directly under the hero, four equal columns separated by hairlines, each with a 16px medium off-white title and 14px secondary-grey body:

- "Built on real experience" — "An architecture that took years of real projects and hard work to get right. You inherit all of that, without the effort."
- "Crafted, not generated" — "Every component and decision, made by a human who cares. Built with intention, and ready to work alongside AI tools."
- "Focused by approach" — "Kindred Kit does not try to do everything. It does the right things well, so you have a foundation worth building on."
- "Created by pros" — "Kindred Kit is built by Mara Ellison, a product maker with over a decade of experience creating interface libraries that scale."

The four columns stack vertically on small screens.

## Foundations

An eyebrow "Foundations", a 32px heading "A thoughtful foundation, architected to scale", and an 18px intro: "Kindred Kit comes with everything you need to hit the ground running — and an architecture that keeps things manageable as your library grows." Below, four selectable feature rows sit beside one large rounded preview panel; selecting a row marks it active with an indigo-tinted background and swaps the preview placeholder to match. The swap timing is not recorded beyond the 150ms hover and colour fades in §8A. The four rows are:

- "Semantic variables" — "The heart of Kindred Kit — purpose-driven variables that make the library adaptable and scalable." Placeholder: variable table panel.
- "Colour palette" — "A full colour palette, already figured out. Light and dark modes included, accessible by default." Placeholder: colour swatch grid.
- "Typography scale" — "All the text styles you will need — from tiny labels to large headings — set up and ready to use." Placeholder: type specimen panel.
- "Effects and styles" — "Shadows, blurs and stroke styles, all defined and ready to apply across your work." Placeholder: shadow and blur samples.

## Light and dark modes

An eyebrow "Light & Dark Modes", a heading "Light and dark modes, built into the foundation", and an intro: "Light and dark mode are not an afterthought in Kindred Kit. They are built into the foundation, so every component responds correctly without any extra work." The visual is a wide rounded placeholder band labelled "Placeholder: split light and dark backdrop", with two overlapping rounded panels in front of it labelled "Placeholder: light mode interface" and "Placeholder: dark mode interface", offset so both remain partly visible. Any scroll-linked movement of these panels is not recorded; keep them static unless a duration is given in §8A.

## Assets

An eyebrow "Assets", a heading "Essential assets, included out of the box", and an intro: "Kindred Kit ships with an extensive icon library, country flags, payment marks, and cursors. All the supporting assets that a real product needs but most libraries leave out." Five cards follow, each with a dense grid of small labelled placeholder tiles, a title and a sentence:

- "Icon Library" — "Thousands of clean, consistent icons organised across a wide range of categories, from the most common interface actions to the more specific."
- "Flags" — "Country flags for every nation, perfect for language selectors, region pickers and more." Placeholder tiles carry two-letter country codes as text.
- "Payment Marks" — "All the major payment methods covered, ready to drop into your payment flows." Placeholder tiles carry generic labels such as "Card", "Wallet" and "Bank".
- "Brand Marks" — "A range of commonly used brand marks available in colour, or monochrome." Placeholder tiles carry invented service initials.
- "Cursors" — "Pointer cursors for adding realistic pointer states to your mockups and prototypes."

## Components

An eyebrow "Components", a heading "All the components you need for a modern interface", and an intro: "From form inputs to popover menus, buttons to avatars — Kindred Kit ships the components real products are built from. Fully drawn, documented, and variable-connected." Below is a dense grid of thirty-eight pill-shaped or lightly rounded name chips in 14px text, in this order: Accordion, Alerts and toasts, Avatars, Badges, Breadcrumbs, Buttons and links, Checkbox, Checklist item, Contained icon, Credit card input, Date input, Date pickers, Dropdown, Empty states, File input, Labels and validation, Loading indicators, Modals, Multi-select input, Number input, One-time-code input, Pagination, Password input, Password strength indicator, Progress bars, Radio button, Segmented control, Select input, Separators, Slider, Switch, Tabs, Tag, Text input, Textarea, Time input, Tooltip, User status. Chip hover fades background over 150ms ease. Under the grid, the same pair of buttons as the hero: "Preview in Northcanvas" and "Buy now".

## Everything included

An eyebrow "The full package", a heading "Everything included with Kindred Kit", and an intro: "One purchase gets you everything. Components, assets, documentation and lifetime updates. No tiers, no add-ons, just a complete library ready to use." Then fifteen feature rows in two columns, each row a small indigo check mark, a 16px medium title and a 14px secondary sentence:

- "840+ Components and Variants" — "Thoughtfully drawn components covering the interface patterns you will need across any modern product."
- "Light and Dark Modes" — "Built into the foundation, so every component responds correctly without extra work."
- "Tokens and Variables" — "A three-tier architecture — primitives, semantic, and component-level — for full control."
- "Colour Palette" — "A comprehensive colour palette for building beautiful, accessible interfaces."
- "Typography Scale" — "A complete type scale with consistent styles applied throughout the library."
- "Accessible by Default" — "Accessibility-first by approach, with contrast and interactive states considered at every level."
- "Scalable Foundation" — "Built on real-world interface architecture, so it grows with your product rather than against it."
- "Customizable by Approach" — "Every layer is built to be replaced — swap colours, type, or components without friction."
- "Latest Canvas Features" — "Built with auto-layout, smart instances, and slots — taking full advantage of what the canvas can do."
- "Full Documentation" — "Every component is documented, with a full getting-started guide so you can hit the ground running."
- "Icon Library" — "Thousands of clean, consistent icons spanning a wide range of categories and interface needs."
- "Assets Library" — "Brand marks, country flags, payment marks, and cursors — everything a real product needs."
- "Styles and Effects" — "A complete set of shadows, blurs, and effects, all connected to the variable palette and ready to use."
- "AI Ready" — "A structured, well-named library that gives AI tools the right foundation to work from."
- "Lifetime Access and Updates" — "One purchase gets you every future version of the canvas file — no subscriptions."

Present all fifteen, in this order, as a two-column list that collapses to one column on small screens.

## Pricing

An eyebrow "Pricing", a heading "Simple pricing with lifetime access", and an intro: "One payment gets you lifetime access to Kindred Kit in Northcanvas, all future updates, and unlimited use across personal and commercial projects." A small badge above the cards reads "Limited time introductory pricing". Three licence cards sit side by side, charcoal with 16px radius, the middle card visually emphasised with an indigo border. Each card contains: licence name, price with the struck-through regular price beside it, "one-time payment", a feature list, a divider, the caption "BUILT USING THE LATEST CANVAS FEATURES" with five small feature chips (Variables, Auto layout, Component properties, Nested instances, Slots), and the two buttons "Preview in Northcanvas" and "Buy now".

- Solo — $64, regular $92. Single user licence.
- Team — $138, regular $228. Five user licence.
- Unlimited — $276, regular $458. Unlimited user licence.

Every card lists the same features: "Free lifetime updates", "Primitive and semantic variables", "840+ components and variants", "1,900+ icons and assets", "Light and dark modes", "Use in unlimited projects". Under the cards, two small secondary-grey notes: "Delivered as a Northcanvas file. Some features may require a paid Northcanvas plan." and "Final price may include local taxes calculated at checkout." Cards stack vertically on small screens. Prices are fictional and the buttons are inert.

## Who it is for

An eyebrow "Who It's For", a heading "For people who care about well made experiences", and an intro: "Kindred Kit is for makers and teams who want a solid foundation to build on, without spending months setting one up from scratch." Six audience cards in a three-by-two grid, each with a title and a sentence:

- "Solo makers and freelancers" — "A professional foundation ready to go, so you can focus on the work instead of rebuilding the same groundwork every time."
- "Product teams" — "A scalable, best-practice foundation that gets your whole team aligned and building together, without months of groundwork first."
- "Agencies" — "Consistent, customizable foundations and components for every client project, without rebuilding from scratch each time you start."
- "Engineers and non-makers" — "A well-structured library that produces thoughtful, considered output even without a drawing background to draw from."
- "AI-assisted builders" — "Structured, library-grounded architecture that gives AI tools the right foundation to work from, no more generic output."
- "Students and learners" — "A real-world interface library built on industry best practices, a great way to see how production libraries are actually structured."

## FAQs

An eyebrow "FAQs", a heading "Frequently asked questions", and the line "Answers to the most common questions asked about Kindred Kit." The accordion is one charcoal rounded panel, maximum about 960px wide, with nine items separated by hairlines. Each trigger is a full-width button with the question in 16px medium off-white and a chevron at the right that rotates when open; the answer region expands with a grid-rows transition of 200ms ease and the chevron rotates over 200ms ease. Only the behaviour in §8A is timed; anything else about the accordion is not recorded.

Questions and answers:

1. "What is Kindred Kit?" — "Kindred Kit is a premium Northcanvas starter kit — a professionally architected foundation with complete variable architecture, 840+ components, and 1,900+ icons and assets."
2. "Why do I need an interface library?" — "Starting from scratch every time is expensive, and inconsistency adds up. Kindred Kit gives a solid, accessible, properly structured foundation that scales with your product."
3. "Can I use Kindred Kit for commercial and client projects?" — "Yes. All licences cover unlimited projects, including commercial work and client projects. Check the licence page for the full details."
4. "How is Kindred Kit different to other interface libraries and kits?" — "Most kits give components; Kindred Kit gives architecture. Its three-tier variable palette — primitives, semantic, component — is built to scale with real products."
5. "Is there a free version available?" — "There is no free version, but you can explore the full library before buying via the Northcanvas preview. It is the real thing — have a proper look around before you commit."
6. "Does Kindred Kit use the latest Northcanvas features?" — "Yes. Kindred Kit is built on Northcanvas's most powerful features — variables, auto layout, component properties, nested instances, and slots — so it works the way Northcanvas is meant to be used."
7. "Do I need a paid Northcanvas account?" — "You can use Kindred Kit on a free Northcanvas account. A paid plan is only needed if you want to publish it as a shared team library — a Northcanvas requirement, not a Kindred Kit one."
8. "Do you offer an educational discount?" — "Yes — 50% off for students and educators. Just email hello@kindredkit.example from your institution's email address and we will sort you out."
9. "What is the refund policy?" — "As a digital product that is delivered instantly, all sales are final. That said, if something is not working as expected, reach out at hello@kindredkit.example and we will do our best to help."

Under the accordion: "Have a question that isn't answered here? Feel free to reach us at hello@kindredkit.example."

## Newsletter

An eyebrow "Stay in the loop", a heading "Subscribe to our newsletter", and the line "Get the latest info, interface tips and exclusive offers from Kindred Kit." A centred email input (maximum about 480px wide, 44px tall, 8px radius) with a "Subscribe" button. Three small bullet points under it: "Kindred Kit updates", "Interface library tips", "Exclusive offers". On submit, the form is replaced by a success panel reading "You're subscribed. We'll keep you in the loop." with a check mark; while submitting, the button shows a spinner rotating once per 700ms, linear, infinite. No real submission happens in this build: prevent the default, show the spinner briefly, then the success panel. The exact spinner display duration before success is not recorded.

## Footer

A dark footer with a hairline top border. Left: the wordmark and the newsletter line is not repeated here. Link columns or a single row: Home, Components, Pricing, FAQ, Buy Kindred Kit. Social links as text: Skyline, X, Dribbble-like "Shots", and Layers — present them as "Skyline", "X", "Shots" and "Layers" pointing to .example addresses. Legal links: Licence, Terms, Privacy. Bottom lines in 13px secondary grey: "© 2026 Kindred Kit. All rights reserved." and "Kindred Kit is not affiliated with Northcanvas, nor is it endorsed by or sponsored by Northcanvas."

## §8A Motion Table

Timings below were measured from the reference page's own stylesheets and scripts, reconciled with a rendered capture where available. "Not recorded" means the motion was not measured; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load, small screens only | Announcement bar track | Marquee translate 0 to -50%, infinite, pauses on hover | 22000ms | linear |
| Page load | Hero headline phrase slot | Phrase enters: opacity 0 to 1, translateY 5px to 0 | 400ms | ease |
| Phrase change | Hero headline phrase slot | Exit before swap (script timer 350ms, then next phrase) | 350ms | ease |
| Phrase 1 shown | Selection box around "customized" | Fades in, then right edge extends to full word width | 300ms, then 650ms | ease with 250ms delay, then cubic-bezier(.25,.1,.25,1) with 850ms delay |
| Phrase 1 shown | Right pink cursor | Fades in, tracks right, then floats up-right | 300ms, 650ms, 2000ms | ease 500ms delay; cubic-bezier(.25,.1,.25,1) 850ms delay; ease-in-out 1500ms delay |
| Phrase 1 shown | Left teal cursor | Fades in, then floats in a small loop | 300ms, then 3500ms infinite | ease 550ms delay; ease-in-out 1200ms delay |
| Phrase 2 shown | Phrase text | Clip-path wipe revealing the text left to right | 650ms | ease-out |
| Phrase 2 shown | Shimmer bar over "optimized for AI" | Gradient sweep left to right, twice (appears after a 700ms script timer) | 1800ms per sweep, 2 iterations | cubic-bezier(.4,0,.6,1) |
| Phrase 2 shown | Gradient orb | Appears scaling 0.4 to 1 (after a 900ms script timer), spins, breathes scale 1 to 1.2 | 400ms appear; 2000ms spin infinite; 3500ms breath infinite | ease; linear; ease-in-out with 400ms delay |
| Phrase 3 shown | Cascade words "architected to" | Each word fades and rises 5px, staggered | 400ms each | ease, delays 0ms and 150ms |
| Phrase 3 shown | Cascade word "scale" | Un-blurs from 8px blur, rises 4px | 700ms | ease-out, 250ms delay |
| Phrase 4 shown | Cascade words "without the bloat" | Each word fades and rises 5px, staggered | 400ms each | ease, delays 0ms, 120ms, 250ms |
| Phrase 4 shown | Strike line through "bloat" | Width grows 0 to full | 650ms | ease-out, 850ms delay |
| Phrase rotation | Whole headline second line | First phrase held about 5000ms; later phrases about 4500ms each; loop of four | 5000ms / 4500ms holds | script timers |
| Page load | Hero collage cards | Drop in: opacity 0 to 1, scale 1.05 to 1, translateY -6px to 0, slight overshoot | 750ms | cubic-bezier(.34,1.56,.64,1) |
| Hover / focus | Buttons, nav links, chips, cards | Background-colour and colour fades | 150ms | ease |
| Hover | Some larger cards | Background-colour and shadow settle | 400ms | ease |
| Click | FAQ accordion answer | Grid-rows expand and collapse | 200ms | ease |
| Click | FAQ chevron | Rotates to open state | 200ms | ease (transform) |
| Submit | Newsletter button spinner | Full rotation, infinite, while submitting | 700ms per turn | linear |
| Scroll | Section reveals, mode panels, asset grids | Not recorded — no scroll-triggered timing was measured; keep static or reveal instantly | not recorded | not recorded |
| Click | Mobile menu overlay open and close | Not recorded | not recorded | not recorded |
| Hover | Pricing cards, audience cards, footer links beyond colour fade | Not recorded | not recorded | not recorded |

Rendered capture at 1440 by 900 and 390 by 844 confirmed the headline phrase loop, selection box and cursors, shimmer and orb, cascade and strike-through, collage card drop, hover colour fades, and the small-screen announcement marquee actually running; no consent or loader animation was present to exclude.

## Responsive

Measured breakpoints: a small-screen layout at max-width 767px, a min-width 768px layout, and one adjustment at max-width 1023px. At 767px and below: the announcement bar becomes the 22000ms marquee; the header collapses to wordmark plus menu button with a full-screen overlay menu; the hero headline drops from the 64px display step to the 32px heading step, hero padding drops from 80px to 40px vertical, and the dashed side hairlines are removed; the credibility row, foundations grid, pricing cards and audience grid stack to one column; the component chip grid and asset tile grids reduce their column counts. Between 768px and 1023px the multi-column grids use intermediate column counts; the exact intermediate counts were only partly measured, so choose sensible two-column layouts there. Rendered capture evidence covers one desktop viewport (1440 by 900) and one mobile viewport (390 by 844); widths between and beyond those were not rendered, so treat intermediate behaviour as specified by the breakpoints above rather than visually verified.

## What does not exist

- No second page: no documentation, blog, licence page, checkout, login, or component detail view is built; those words appear only as inert links.
- No real editor, canvas, or component playground; "Preview in Northcanvas" is an inert button.
- No real payment, price calculation, tax, or licence delivery.
- No real newsletter submission, email sending, or account creation.
- No embedded photographs, icon fonts, flag images, payment logos, or brand logos; all are labelled placeholder boxes or text tiles.
- No consent banner, pop-up, chat widget, autoplaying media, or tracking.
- No light-mode version of this page itself; light mode appears only as a labelled placeholder panel in its section.
- No search, filtering, sorting, or pagination of the component list.
- No testimonials, logos row, or statistics band beyond what is specified above.

## Build

Build one self-contained HTML page, inline styles and script, no external fonts, images, libraries, or analytics. Semantic landmarks throughout. Headline rotation cycles four phrases with §8A timers, pauses when hidden, off under prefers-reduced-motion. FAQ: native buttons, aria-expanded, region panels. Mobile menu traps focus, closes on Escape, restores focus. Placeholders use role="img" with matching aria-labels. Outbound buttons point to anchors or .example addresses only.

## Verify

- Open the page at 1440 by 900 and 390 by 844: announcement bar, header, hero, and every section appear in the specified order with no horizontal scroll.
- Watch the hero for at least twenty seconds: all four phrases appear in order with the selection box and cursors, shimmer and orb, cascade, and strike-through, each held roughly as timed in §8A.
- On a narrow viewport, confirm the announcement marquee runs and pauses on hover, and the mobile menu opens, closes on Escape, and locks body scroll.
- Tab through the page: every link, button, accordion trigger and the email input is reachable with a visible indigo focus ring.
- Open and close each FAQ item; only the answer height and chevron animate, at 200ms.
- Submit the newsletter form with a sample address: spinner, then the success panel, with no network request.
- Search the finished file: exactly the seven hex colours from §1 appear, no external URLs except .example addresses and in-page anchors, no proprietary typeface names, and no consent banner markup.
- Enable prefers-reduced-motion and reload: the headline shows the first phrase statically, and marquee, shimmer, orb and cursor motion are off.
