---
title: Cobalt Harbor Hosting Pricing
sourceUrl: https://share.getf.ly/a37y3e/?page=%2Fdesign-trends%2F
siteType: SaaS
author: tole
tags: hosting, pricing, comparison-table, faq, add-ons
---

# Cobalt Harbor Hosting Pricing

## Role

You are a front-end developer building a single, self-contained marketing page for Cobalt Harbor, a fictional managed website-hosting service aimed at independent designers, small studios, and growing client rosters. Work only from this specification. Every brand name, product name, price, limit, person, and sentence of copy in this document is invented for the replica; do not import real company names, real product names, real testimonials, or real prices from anywhere else.

## Goal

Recreate a long, conversion-focused pricing page with this exact reading order: a slim utility strip, a main navigation header, a centred hero heading with three plan cards and a wide custom-plan strip, a detailed four-column comparison table grouped into platform features, workflow tools, support, and optional extras, a personalised-plan call to action, an add-ons section with four illustrated rows, a frequently-asked-questions list, a final try-it band, and a large multi-column footer. The page should feel friendly, rounded, and confident rather than enterprise-stern: deep teal ink, bright sky-blue calls to action, a warm yellow accent reserved for the closing band, generous white space, pill-shaped buttons, and small tick marks doing most of the persuasive work in the table.

## Rules

- Build one page only. Do not add routes, a checkout, a login flow, a blog, a dashboard, or any account area; every call to action is an inert link or button.
- Use only the fictional copy supplied here, or close paraphrases of it in the same tone. Never substitute real brand, platform, plugin, framework, or company names.
- Colours: use only the measured hex values listed in section 1, plus plain white and black where a surface needs them. Do not introduce additional hex colours.
- Type: describe and implement type by character only, as specified in section 1. Do not name or load any proprietary typeface.
- Media: every illustration, screenshot, portrait, logo, and icon is a labelled placeholder box or a simple inline geometric mark drawn with CSS or inline SVG shapes. Do not fetch stock photography or external images.
- Links and email addresses use the reserved `.example` suffix only, for example `https://cobaltharbor.example/pricing` and `hello@cobaltharbor.example`. Never use a real-looking domain.
- Do not build any cookie banner, consent dialog, privacy prompt, or tracking notice of any kind.
- Do not build a chat widget, a search overlay with real results, a currency converter, or a working billing-period toggle; the annual-billing note is static copy.
- Motion must follow the motion table in section 8A exactly: durations and easings given there are measured values, and anything marked not recorded must stay unanimated or use an instant state change rather than an invented duration.
- Keep the comparison table readable without horizontal scrolling on desktop; on narrow screens it may scroll sideways inside its own container, but the page itself must never scroll sideways.
- Accessibility: one top-level heading, logical heading order, visible focus outlines, sufficient contrast for body text, tick marks paired with visually hidden text such as "included", and tooltips that also work from keyboard focus.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used consistently across the whole page:

- Deep harbour teal `#01516e` — headings, header background accents, footer background, primary text on light surfaces where a softer ink is wanted.
- Sky blue `#50c6db` — primary pill buttons, links on dark surfaces, tick-adjacent highlights, active states.
- Leaf green `#51bb7b` — tick marks in the comparison table and small positive indicators.
- Warm signal yellow `#f0ce15` — reserved for the closing try-it band button and tiny accent details; never a page background.
- Ink charcoal `#262727` — main body text and dark headings on white.
- Slate grey `#5d5e5e` — secondary body text, table row labels, captions.
- Hairline grey `#e7e7e7` — card borders, table row rules, dividers.

Surfaces are otherwise plain white, with very light grey panels described in words only (no extra hex) for alternating table groups and the add-ons background. The overall impression is white and airy at the top, teal and confident in the header and footer, with sky blue carrying every interactive moment.

Typography by character:

- Display headings: a warm, slightly bookish serif with soft bracketed serifs and a friendly, editorial feel, used large and tight for the hero heading and section headings. Headings are sentence case, never shouty, with line-height around 1.1 to 1.2.
- Interface and body text: a rounded geometric sans-serif with soft terminals, used for navigation, buttons, plan names, prices' labels, table text, and paragraphs. Buttons and eyebrow labels are uppercase, bold, letter-spaced slightly, at about 14px.
- Body copy sits around 16px to 18px with line-height near 1.5. Secondary copy and table labels sit around 14px to 15px. Plan prices are large rounded-sans numerals around 42px to 56px with a smaller currency symbol and a smaller "/mo" suffix aligned to the baseline.
- Section headings run roughly 32px to 42px. The hero heading runs roughly 42px to 56px depending on viewport. Small print, footnotes, and footer links run 12px to 14px.

Shape language: plan cards and table containers use a small 4px corner radius with a 1px hairline border; buttons are fully pill-shaped (radius around 40px, effectively half their height); small chips and inputs use 3px to 6px radius; circular icon badges are true circles. Shadows are soft and rare: plan cards gain a gentle drop shadow on hover, and dropdown panels carry one soft shadow. Everything else is flat.

Layout rhythm: a centred content column of roughly 1100px to 1180px maximum width with side padding that shrinks on small screens. Sections are separated by generous vertical padding, roughly 64px to 96px on desktop and about half that on mobile. The three plan cards sit in an equal three-column row with narrow gutters of about 14px; the comparison table aligns its four plan columns under the same visual grid so the eye can travel from card to column.

## §2 Utility strip and header

At the very top sits a slim utility strip, about 32px tall, in deep teal, carrying a short row of small links on the left (for example "For studios", "For freelancers", "Partners") and a right-aligned pair of quiet links such as "Help" and "Log in". Text is small, white or pale, and the strip never wraps to two lines; on narrow screens the left links collapse away and only the right pair remains.

Below it, the main header is a white bar with the Cobalt Harbor wordmark on the left: a simple circular harbour-wave mark drawn from two stacked arcs inside a ring, followed by the name in the rounded sans, bold, deep teal. Primary navigation sits centre or right: "Product", "Resources", "Agency partners", and "Pricing", with "Pricing" marked as the current page. Items with sub-menus show a small chevron. On the right are a quiet "Chat with us" text link, a "Log in" text link, and a sky-blue pill button reading "Get started". A search icon button sits near the right edge. The header is not sticky in any dramatic way; if it sticks, it does so plainly with a hairline bottom border and no shrink animation (shrink behaviour not recorded).

Dropdown panels for "Product" and "Resources" are wide white cards with a soft shadow and 4px radius, listing four entries each: a bold title line and a one-line description beneath, for example "Managed hosting — the calm way to run client sites" and "Guides — plain-English hosting explainers". Panels open on hover or focus on desktop and are absent on mobile, where a hamburger button opens an off-canvas panel instead. The off-canvas panel slides from the right over a dimmed page, lists the same navigation stacked vertically with larger tap targets, and ends with the "Get started" pill and "Log in" link. The hamburger icon is three horizontal lines that morph toward a close mark; its line transition is measured in section 8A.

## §3 Hero and plan cards

The hero is centred text on white. A small eyebrow line is not required; instead the page opens with a large serif heading, "Hosting plans that keep up with your client list", followed by a rounded-sans subheading of two lines: "Managed hosting that keeps every site fast, secure, and calm, with the workflow tools you need to build beautiful sites for yourself and your clients." A short reassurance row under the subheading may carry three small tick items: "Free migrations", "Round-the-clock support", "60-day money-back promise". Keep the hero compact; the plan cards begin within the first viewport on desktop.

Three plan cards follow in a row. Each card is white, hairline-bordered, 4px radius, with centred content and internal padding around 28px to 36px:

- Card one, "Starter": tagline "Our most popular single-site plan", price "$19/mo", billing note "Billed at $228/year. Includes two months free.", sky-blue pill button "Get started", then a short feature list: "1 site", "20,000 monthly visits", "10 GB storage", "50 GB bandwidth".
- Card two, "Freelance": tagline "A great setup for your growing client list", price "$74/mo", billing note "Billed at $888/year. Includes two months free.", the same button, then "Up to 10 sites", "90,000 monthly visits", "20 GB storage", "200 GB bandwidth". This card carries a small "New" tag near its top corner that swings once on load (see section 8A), plus a slightly stronger border and shadow to mark it as the recommended tier; keep the treatment subtle.
- Card three, "Studio": tagline "A powerful deal for your next-level business", price "$189/mo", billing note "Billed at $2,268/year. Includes two months free.", the same button, then "Up to 30 sites", "350,000 monthly visits", "50 GB storage", "500 GB bandwidth".

Prices are the visual anchor of each card: large numerals, small dollar sign raised, "/mo" smaller and grey. Feature list items are separated by hairlines or generous line spacing, each with a small green tick or a bolded quantity. Hovering a card deepens its shadow only; the card does not lift, tilt, or scale (see section 8A). Buttons darken or shift background colour on hover over the measured duration.

Directly beneath the cards sits a wide custom-plan strip, full content width, light grey panel or white with hairline border: heading "Get a custom-built plan", one sentence "Do not see what you need above? We can support unusual sites and requirements, whether you run thirty sites or one mission-critical project.", and a pale pill button "Get started" aligned right on desktop and stacked below on mobile. Under the strip, a small centred footnote reads "Prices are in US dollars and may vary depending on server location."

## §4 Comparison table

Section heading, serif, centred or left-aligned: "Compare plans". A short intro line follows: "Growing your business or just have one site? Compare our plans to find the right one for you." The table itself has five columns: a wide row-label column and four plan columns headed "Starter $19/mo", "Freelance $74/mo", "Studio $189/mo", and "Custom", each of the first three with a small "Choose plan" pill button under the price and the fourth with a "Get started" pill. Column headers repeat the card prices so the table stands alone.

The first rows are quantities: "Sites" (1 / Up to 10 / Up to 30 / 30+), "Visits" (20,000 / 90,000 / 350,000 / Millions+), "Storage" (10 GB / 20 GB / 50 GB / Custom), "Bandwidth" (50 GB / 200 GB / 500 GB / Custom). Quantity cells are centred, semibold, charcoal.

Below that, feature rows are grouped under bold group-heading rows that span the table or sit in the label column with a light grey background:

- Platform features: "Modern runtime ready", "Smart caching layer", "Content delivery network", "Simple security certificates", "Ten premium starter themes", "Design framework included", "Additional sites ($16/month each)", "Global availability", "Self-healing technology", "Plugin security alerts".
- Workflow tools: "Reusable blueprints", "Team organisations", "Billing transfer", "Local development environment", "Staging sites", "Collaborators", "Nightly backups kept 30 days", "Single sign-on file access", "Secure shell gateway", "Site cloning", "Analytics add-on included".
- Support: "Free migrations", "24/7 chat support", "Migration dashboard", "Dedicated account manager", "Quarterly business reviews".
- Optional add-ons: "Managed plugin updates", "Performance insights", "Security insights", "White-label billing".

Each feature cell contains either a green tick (included), a dash or empty cell (not included), or a short word such as "Add-on". Lower tiers miss the advanced rows: for example dedicated account manager and quarterly reviews appear only in the Custom column, white-label billing appears in Studio and Custom, and most platform and workflow rows are ticked across all four columns. Many row labels carry a small "Learn more" link or an information icon; hovering or focusing it reveals a tooltip card, white with hairline border and soft shadow, containing one or two sentences explaining the feature in plain language, for example under smart caching: "Our caching layer automatically skips the pages your shop and forms need kept fresh." Tooltips are the only popovers on the page and must dismiss on blur or Escape. Row hover may tint the row very lightly; no row expands, and there is no accordion inside the table.

## §5 Personalised-plan call to action

A centred band on a very light grey or pale blue-grey panel: serif heading "Get a personalised hosting plan", supporting line "Whether you have one site or one hundred, we will build a plan that is the perfect fit." Two actions sit side by side: a sky-blue pill "Talk to sales" and a quiet text link "Not ready to talk? Watch the three-minute demo". A small note under the actions reads "Prefer email? Write to hello@cobaltharbor.example and we will reply within one business day." The band is compact, one screen-third at most, and contains no form fields.

## §6 Add-ons

Section heading "Get more with add-ons" with intro "Enhance your plan with above-and-beyond services and solutions." Four add-on rows follow, alternating text and illustration sides on desktop and stacking illustration-first on mobile. Each row has a labelled placeholder illustration box (roughly square or 4:3, pale background, dashed or hairline border, centred label such as "Illustration placeholder: performance dashboard card"), a serif subheading, a two-to-three sentence description, a price line, a short tick list, and a text link or pale pill to explore further:

- "Performance insights" — monthly expert reports highlighting speed, weak spots, and clear next steps. Price line "First site $19/mo, each extra site $2/mo". Ticks: "Monthly performance summary", "Actionable insights", "Delightful performance dashboard". Link "Explore performance insights".
- "Managed plugin updates" — careful updates handled by automation plus real specialists, with visual checks after every change. Price line "Each site $6/mo; bulk pricing for 30+ sites". Ticks: "Specialist oversight", "Advanced settings", "Visual regression checks". Link "Explore managed updates".
- "Security insights" — visibility into attacks and risks so you can sleep extra well. Price line "Starting at $19/mo". Ticks: "Monthly security summary", "Actionable insights", "Quarterly security audits". Link "Learn more".
- "White-label billing" — a billing experience under your own brand; resell hosting and your own services at your own prices. Price line "$79/mo". Ticks: "Custom subscription packages", "Client-facing dashboard", "Behind-the-scenes support team". Link "Learn more".

Illustration placeholders may include simple decorative shapes — a magnifier circle, a modal card outline, a bar-chart block — drawn in the palette colours, echoing a friendly product-illustration style without copying any real artwork. Decorative shapes may scale in when the row scrolls into view using the measured transform transition in section 8A; if that behaviour cannot be implemented cleanly, keep them static rather than inventing a different animation.

## §7 FAQ and closing band

Section heading "FAQ" with the line "As many of the answers as we could compile." Six questions follow as a simple list, each question a bold rounded-sans line and each answer a short paragraph or two of slate-grey body text, separated by hairlines. The list may be presented as expandable items or fully open; if expandable, the open-close motion is not recorded and must be instant or use only the measured generic fade from section 8A. Questions and answer substance:

- "What is a visit?" — a unique visitor address in a 24-hour period, with known bots and attackers filtered out before counting; the plan you need follows from monthly visits.
- "How do additional sites work?" — add a site to any plan for $16/month or $160/year, two months free on annual billing, until the next tier makes more sense.
- "Is there a discount for yearly payment?" — yes, annual plans include two months free.
- "Do you charge overages?" — yes, small and predictable: $1 per extra thousand monthly visits and $1 per extra gigabyte of storage, instead of throttling or switching sites off, with a worked example in the answer.
- "Why pay for managed hosting?" — caching, security, updates, and expert support handled at platform level, so no pile of plugins to babysit.
- "What is the refund policy?" — a 60-day money-back promise on new Starter and Freelance plans, excluding custom onboarding, upgrades, and renewals; Studio and Custom plans are excluded.
- Optionally a seventh: "Do you offer email accounts?" — no; use a best-of-breed email provider, with a help-doc link to `https://cobaltharbor.example/help/email`.

A closing line asks "Have a question that is not listed?" with a link "Chat with us".

The final band before the footer is deep teal with centred white text: serif heading "Try Cobalt Harbor today", line "Launch your next site in minutes.", two tick items "Free migrations" and "24/7/365 support", and a warm yellow pill button "Get started" with charcoal text. This is the only place the yellow appears at full strength.

## §8 Footer

The footer is deep teal, white and pale text, with the wordmark and a one-line description at the top left, then link columns: "Product" (Pricing, Sign up, Move your sites, Go live, Become a partner), "Features" (Managed hosting, File access, Collaborators, Billing transfer, Staging environment, Local development, Free migrations, Round-the-clock support), "Add-ons and services" (All features, For studios, For freelancers, High-traffic sites, Marketing teams, Online shops, Testimonials), "Resources" (Blog, Studio directory, Free starter themes, Ebooks, Videos, Case studies), "Company" (About, Press and media, Security, Careers, Life at Cobalt Harbor, Contact us), and "Get support" (Help docs, App status, Product updates, Partner directory, Upgrade plan). A social row carries five simple circular icon placeholders labelled for screen readers. The bottom row carries a copyright line with a fictional year range, a "Privacy policy" link, and a short trademark sentence written generically, for example "All product names are trademarks of their respective owners." Footer links brighten on hover using the measured colour transition; nothing in the footer expands or animates beyond that.

## §8A Motion Table

Motion was reconciled from rendered observation first, then the page's own measured styles, then script literals. The page is mostly still: nothing loops, nothing parallaxes, and the only entrance flourish is a small swinging tag. Everything else is short hover and navigation feedback in the 110ms to 300ms range. Fractional, interrupted hover transitions observed during rapid pointer movement are reported at their nominal durations below.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load, after a delay | Small "New" tag on the recommended plan card | Gentle side-to-side swing, settling upright, played once | 1000ms, delay 2000ms | ease per keyframe | Rendered on both viewports |
| Hover / focus | Utility-strip links and their icons | Background fade and icon fill colour change | 220ms | cubic-bezier(0.65, 0.05, 0.36, 1) | Rendered on desktop; measured in styles |
| Hover / focus | Main navigation items with dropdowns | Text colour change | 250ms | ease-in-out | Rendered on desktop |
| Hover / focus | Resources dropdown panel | Small transform shift as the panel presents | 110ms | cubic-bezier(0.2, 0.3, 0.25, 0.9) | Rendered on desktop |
| Hover / focus | Wordmark and plain text links | Colour change | 250ms | ease | Rendered on both viewports |
| Hover / focus | Plan-card and comparison-table pill buttons | Background colour change | 200ms | ease | Rendered on mobile; measured in styles |
| Hover / focus | Pale pill buttons and closing-band button | Background and colour change | 250ms | ease-in-out | Measured in styles |
| Hover | Plan card | Soft drop shadow deepens; no lift, tilt, or scale | 300ms | ease-in-out | Rendered on mobile; measured in styles |
| Hover / focus | Add-on row buttons and footer links | Colour change | 250ms | ease | Rendered on mobile |
| Tap / click | Hamburger lines (mobile) | Line colour change as the menu state toggles | 300ms | ease-in-out | Rendered on mobile; line morph measured in styles at 300ms ease-in-out |
| Scroll into view | Add-on illustration decorative shapes | Scale from collapsed to full size, some shapes delayed | 400ms, delays up to 1000ms on selected shapes | ease | Measured in styles only; not confirmed rendered, so implement exactly as stated or leave static |
| Hover / focus | Comparison-table tooltip | Fade in | 200ms to 400ms depending on tooltip variant | ease | Measured in styles only; exact variant not recorded |
| Hover | Testimonial-style quote block, if present in a variant | Opacity and 4px vertical settle | 350ms, delay 500ms on the active state | ease | Measured in styles only; no testimonial block is required by this specification |
| Click | FAQ question expand/collapse | Not recorded | Not recorded | Not recorded | Use an instant toggle; do not invent a duration |
| Click | Mobile off-canvas panel slide | Not recorded | Not recorded | Not recorded | Panel may appear instantly or with the hamburger colour change only |
| Scroll | Hero, plan cards, table rows, add-on text, FAQ, footer | No entrance animation | Not recorded | Not recorded | Content is simply present; do not add fade-up reveals |
| Load | Decorative usage/progress bars inside plan area | Excluded from this specification | Not recorded | Not recorded | Do not replicate progress-bar animation; a static bar or no bar is acceptable |

Script literals agree with the quiet picture above: generic fade and slide helpers exist in the page scripts, including a slow fade variant, but no script-driven sequence was rendered on this page beyond the table above, so none is specified. No spinner, skeleton, loader, or consent animation is to be built.

## Responsive

Breakpoints are measured from the page's own stylesheets; the dominant ones cluster around 30em, 50em, 60em, and 75em, with additional pixel breakpoints near 600px, 800px, 960px, 1024px, and 1100px. Implement behaviour approximately as follows, and do not claim finer fidelity than this: above roughly 60em the full desktop layout applies — three plan cards in a row, five-column comparison table, alternating add-on rows, multi-column footer. Between roughly 50em and 60em the plan cards may stay three-across with tighter padding while the comparison table begins to scroll sideways inside its container and the footer columns wrap to three per row. Below roughly 50em the header collapses to wordmark plus hamburger, the utility strip keeps only its right-hand links, plan cards stack full-width in order Starter, Freelance, Studio, the custom strip stacks its button under its text, add-on rows stack illustration above text, the FAQ becomes a single column, and footer columns wrap to two per row then one. Below roughly 30em type steps down one notch, buttons stretch to comfortable tap width inside cards, and table quantity cells keep their size while the table container scrolls horizontally with a visible affordance. Both a wide desktop viewport (1440 by 900) and a narrow mobile viewport (390 by 844) were observed rendered, so the stacked mobile order and the three-across desktop order are both confirmed; intermediate widths between those two points were not individually observed and follow the breakpoint behaviour described above.

## What does not exist

- No cookie or consent banner, dialog, or preferences panel, in any language.
- No working checkout, cart, account creation, login, dashboard, or billing portal; all such links are inert.
- No monthly/annual billing toggle, currency switcher, or price calculator; prices are static annual-billing figures.
- No live chat widget, chatbot bubble, or support messenger, despite "Chat with us" text links.
- No search results page or working site search; the search icon is decorative or opens an inert field.
- No testimonials carousel, logo wall, video player, or embedded demo on this page; the demo is a text link only.
- No blog index, article cards, newsletter form, or email capture field anywhere, including the footer.
- No dark-mode toggle, language switcher, or region selector.
- No scroll-jacking, pinned hero, parallax layers, or full-screen intro gate; the page scrolls natively from top to bottom.
- No real brand names, real product names, real prices, real people, or real testimonials anywhere in the build.

## Build

Build a single static page with semantic HTML: header, main with one section per numbered part above, and footer. Use one stylesheet, custom properties for the seven palette values, and fluid type with clamp where it helps the hero and section headings. The comparison table should be a real table element with proper header cells and scope attributes, wrapped in a horizontally scrollable container for narrow screens. Ticks are inline SVG or a CSS-drawn check in leaf green, always paired with visually hidden "included" text; absent features use a muted dash with visually hidden "not included" text. Tooltips are small absolutely positioned cards tied to their trigger with aria-describedby, shown on hover and focus, hidden on Escape. The off-canvas mobile navigation is a fixed panel translated off-screen when closed, with a dimmed backdrop, focus moved into it on open and returned on close. Placeholder illustrations are bordered boxes with centred labels and optional simple geometric decoration in palette colours. No external fonts, images, scripts, or network requests of any kind; system font stacks chosen to match the character descriptions in section 1. Keep JavaScript minimal: mobile menu toggle, tooltip dismissal, and, only if implemented exactly as measured, the add-on illustration reveal. Everything else must work with JavaScript disabled.

## Verify

- Header fields present and correct; title between 2 and 80 characters; at most five tags.
- Reading order matches section 2 through section 8 with no extra sections inserted.
- Only the seven measured hex values appear, plus white and black; search the stylesheet to confirm no other hex sneaks in.
- No proprietary font names anywhere; type described and implemented by character only.
- Every link and email uses the `.example` suffix; no real domains, no real brand or product names, no real prices.
- Plan cards show the fictional prices $19, $74, and $189 with matching comparison-table headers and the custom strip beneath.
- Comparison table groups appear in order: quantities, platform features, workflow tools, support, optional add-ons; ticks and dashes match the inclusion pattern described.
- Motion matches section 8A: measured durations and easings only, not-recorded behaviours left instant or absent, no invented milliseconds.
- At a wide viewport the three cards sit in one row and the table fits without page-level horizontal scrolling; at a narrow viewport cards stack, the hamburger appears, and only the table container scrolls sideways.
- Keyboard pass: navigation, dropdowns, tooltips, FAQ, and footer links are all reachable with a visible focus outline, and Escape closes the mobile panel and any tooltip.
- No cookie banner, chat widget, checkout, toggle, or form appears anywhere on the page.
