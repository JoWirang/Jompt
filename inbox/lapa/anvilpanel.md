---
title: Anvilpanel Internal App Platform
sourceUrl: https://retool.com/
siteType: Tech & SaaS
author: tole
tags: internal apps, ai builder, enterprise software, governance, saas
---

# Anvilpanel Internal App Platform

## Role

You are a senior front-end engineer and product designer building a polished marketing homepage for Anvilpanel, a fictional platform that helps operations, engineering, and business teams create governed internal software with the help of an AI prompt builder. Work as if this page will be reviewed by a design lead who cares about hierarchy, restraint, believable product detail, and motion that feels engineered rather than decorative. Every name, company, person, statistic, article, and product label in this specification is fictional and must stay fictional in the build.

## Goal

Recreate the structure, pacing, and visual character of a modern enterprise software homepage: a slim announcement bar, a quiet top navigation, a large centred hero built around a prompt composer, three ways to build, a data-connection section, a governance section, a reasons-to-choose section, customer proof with large outcome numbers, industry panels, a closing call to action, a latest-articles row, and a dense multi-column footer. The page should feel light, precise, and confident, with generous white space, hairline borders, soft off-white surfaces, near-black text, and small moments of colour used only where they earn attention.

The visitor should understand three ideas within the first screen: describe what you need, connect it to real operational data, and ship it inside guardrails that an IT team can approve. Nothing on the page should look like a generic template. Product surfaces must read as labelled placeholder panels with realistic fictional interface fragments — tables, approval queues, status pills, charts, and form rows drawn with plain boxes and text — rather than photographs or stock imagery.

## Rules

- Build one self-contained homepage. Do not add checkout, account creation, a real sign-in flow, or any working back end.
- Use only the fictional brand Anvilpanel and the fictional copy supplied here. Invented customer names, people, and figures below are the only ones allowed.
- Contact links use the reserved example domain form, for example hello@anvilpanel.example. Never link to a real company.
- Media is represented by labelled placeholder boxes with a short caption inside each box, such as "Placeholder: approval queue panel". Do not hotlink images and do not imitate a real product screenshot pixel for pixel.
- Do not include a cookie banner, consent dialog, chat bubble, newsletter pop-up, or exit-intent overlay.
- Keep the palette to the seven measured colours listed in the palette section. Tints may be produced with opacity over those colours, but no additional hex values may be introduced.
- Type is described by character only. Use a clean humanist sans for interface text and headlines, with a mono face reserved for tiny labels, keyboard hints, and data values.
- Motion must follow the measured table in section 8A. Where a duration is not listed there, treat it as not recorded and keep the change instant or use a listed neighbouring value only when the table explicitly allows it.
- Respect reduced-motion preferences: entrance fades, shimmer, marquee movement, and pulsing borders stop, and content remains fully visible.
- The page must remain readable with JavaScript disabled. Interactive flourishes enhance the page; they never gate the copy.

# Replica Specification

## §1 Palette and type

The measured palette is deliberately narrow. The page ground is a warm off-white, #f7f8f4. Primary text and dark panels use a soft near-black, #151515. A pale sage-cream, #e9ebdf, fills quiet cards, the announcement strip, and alternating section bands. Deep slate blue, #2d4c71, carries links, selected states, and the darker end of gradients. A brighter steel blue, #518dd2, is the interactive accent for focus rings, chart lines, and small highlights. A muted coral, #e8765e, appears sparingly as a warm glow behind the hero composer and inside one or two status accents. Pure white, #fff, is reserved for raised cards, the composer surface, and text on dark panels. Hairlines are the near-black or white at low opacity rather than a separate grey hex.

Typography is a tight, engineered sans. The hero headline is large, medium weight, slightly tight in letter spacing, and balanced across two lines at desktop width. Section headlines step down in a clear scale and stay left-aligned except in the hero and closing band, which are centred. Body copy sits around sixteen to eighteen pixels with relaxed line height. Eyebrows, table headers, and footer column labels are small, uppercase or sentence-case mono-adjacent labels with wider tracking. Buttons use a compact fourteen-pixel medium weight. Numbers in the proof section are oversized, tabular, and near-black, with the unit or multiplier set smaller beside them. Corner radii are modest: small controls around six to eight pixels, cards around twelve pixels, and pills fully rounded. Shadows are soft and shallow, mostly a one-pixel ring plus a faint drop, never a heavy floating-card effect.

## Announcement bar and navigation

At the very top sits a slim announcement strip on the pale sage-cream ground. Centred text reads "Introducing Anvilpanel OS, the operating layer for governed workplace AI" followed by a small arrow. The whole strip is one link. It is roughly forty pixels tall on desktop, the text is small and medium weight, and it does not stick when the page scrolls.

Below it, the main navigation is a white-to-off-white bar with a hairline bottom border. On the left is the Anvilpanel wordmark: a small square mark with a cut corner beside the name in medium weight. Centre-left navigation items read Solutions, Audience, Resources, Use cases, and Pricing, each with room for a dropdown caret where appropriate. On the right sit an "Ask AI" pill with a keyboard hint showing the command key and K, a quiet "Sign in" link, an outlined "Book a demo" button, and a solid near-black "Start for free" button with white text. On narrow screens the centre items collapse behind a menu button, while Sign in and Start for free remain visible if space allows. Dropdown panels, when opened, are white cards with a hairline ring, two columns of short links with one-line descriptions, and a footer row linking to documentation at docs@anvilpanel.example style addresses only where a contact is needed. Hovering a navigation item deepens its text colour and reveals an underline that grows from the left; the measured colour and border transitions for this are listed in the motion table.

## Hero and prompt composer

The hero is centred, airy, and built around one idea. A small pill above the headline reads "New" in a dark chip followed by "Explore the new Anvilpanel app builder for free" with an arrow. The headline reads "Secure your vibe-built apps" in very large type, followed by a supporting line: "Write a prompt, mention your data with @, and get a production-ready internal app with enterprise security and governance built in." Under the supporting line are three starter actions presented as quiet tabs or chips: "Starter prompts", "Import", and "Build". Selecting one changes the composer placeholder and the example content beneath it.

The composer itself is the visual centrepiece: a wide white rounded panel with a hairline ring, a slowly pulsing gradient border, and a soft coral-and-blue glow behind it. Inside, placeholder text shimmers gently, reading "Describe the app your team needs…" with a blinking caret. A bottom row inside the composer holds small attachment and data-source chips on the left and a solid circular submit arrow on the right. Beneath the composer, a row of three quiet links reads "See what is new", "Watch the film", and "View the app gallery". A large labelled placeholder panel below shows a fictional generated app: a left rail, a table of warehouse orders, an approval column, and a small chart, all drawn as flat boxes with fictional labels. The hero entrance is a staggered fade-and-rise for headline, body, and actions, using the measured timings in the motion table, and it must never leave content hidden if animation is unavailable.

## Apps that mean business

The next section opens with the headline "Apps that mean business" and a short paragraph explaining that Anvilpanel builds powerful internal apps from anywhere, not throwaway demos. Three large cards follow in a row on desktop and stack on mobile. The first card, badged "New", is titled "Anvilpanel app builder" and explains that describing what you want returns a full production-ready app with security and governance included; its link reads "Learn about the app builder" and its placeholder panel shows a prompt turning into a form and table. The second card, "Build with AI agents", explains using a command-line interface or a model-context server to build an app and deploy it inside the governed workspace; its link reads "Read the docs: agents and CLI" and its placeholder shows a terminal-like panel with fictional commands. The third card, "Import existing code", explains deploying apps first built elsewhere by uploading an archive or syncing a repository; its link reads "Read the app import guide" and its placeholder shows an import progress panel. Cards have white grounds, hairline rings, twelve-pixel radii, and a hover state where the border deepens and the card lifts by a couple of pixels using the measured transform timing. Card headlines transition colour on hover.

## Connect to production data

This section pairs text on one side with a wide placeholder panel on the other. The headline reads "Securely connect to your production data". Body copy explains that every app connects directly to production data sources and that access follows existing permissions with no extra configuration. A link reads "See the full list of integrations". The placeholder panel shows a fictional data-source list — orders database, customer records, inventory service, support queue, billing ledger — each row with a status pill such as Connected, Read only, or Approval required, plus a small permissions matrix of roles against read, write, and approve columns. Rows highlight on hover with a background-colour transition. A secondary strip beneath lists fictional integration categories as text chips: Databases, Warehouses, APIs, Spreadsheets, and Identity providers. No real vendor names appear anywhere.

## Ship safely with governance

The governance section mirrors the previous layout with the panel on the opposite side. The headline reads "Ship safely, with governance built in". Copy explains deploying with authentication, access controls, and audit logging already in place, so teams move fast without sacrificing security. The link reads "Learn about security and governance". The placeholder panel shows an audit trail: fictional entries such as "Mara approved the refunds queue", "Devon changed a role to read only", and "Release 42 promoted to production", each with a timestamp and a small avatar initial disc. A row of three small badges beneath the copy reads "SSO ready", "Audit logged", and "Role based". Expanding rows in this section use the measured grid-rows and opacity transition so detail panels open smoothly rather than snapping.

## Why enterprises choose Anvilpanel

A pale band introduces the headline "Why enterprises choose Anvilpanel" with three columns beneath. The first, "Production-ready from day one", argues against choosing between speed and passing a security review, noting there is no rebuild and no audit scramble. The second, "From one great app to operational excellence", explains that point solutions help build apps while Anvilpanel changes how the business operates, with one platform to manage and scale everything. The third, "More teams building, no new risk", explains that business teams move fast while IT keeps full visibility and governance stays centralised. Each column has a small numbered label, a headline, and two or three sentences. Columns fade and rise as they enter the viewport using the measured opacity and translate timings, staggered slightly by position.

## Customer proof

The proof section headline reads "Trusted by 10,000+ teams to generate production-ready AI applications", using the fictional figure as written. Beneath it is a grid of story cards with oversized outcome numbers. Fictional examples: "Northwind Pantry saved $8M and 20,000+ hours", "10x reduction in development time across 1,600 studios" for a fictional studio group, "10x increase in patients treated" for a fictional clinic network, "Harbourline saved $6M and 36,000+ hours", and "$3M+ profit generated and 80% faster development" for a fictional retailer. Each card carries a "Read story" link and a labelled placeholder box where a customer mark or photo would sit. Two wider industry panels follow: one for supply chain, describing manufacturers and logistics companies modernising warehouses, fulfilment centres, and global supply networks; and one for financial services, describing banks and fintech companies modernising operations without compromising compliance. Cards use white grounds, hairline rings, and hover border deepening. A slow marquee row of fictional customer names in muted text may run beneath the grid, moving at the measured marquee timing, pausing under reduced motion, and never duplicating content for screen readers.

## Start today

The closing band returns to the composer motif. The headline reads "Start today", the "New" pill and "Explore the new Anvilpanel app builder for free" line repeat, and the same three starter actions — Starter prompts, Import, Build — sit above a second composer with shimmering placeholder text and a submit arrow. Two buttons beneath read "Start for free" in solid near-black and "Book a demo" outlined. The band sits on the pale sage-cream ground with the coral glow returning faintly behind the composer, tying the page together.

## Latest articles

Under the headline "Get the latest from Anvilpanel", three article cards appear. Fictional headlines: "Introducing Anvilpanel OS" by Dana Whitfield, "5 enterprise AI trends that defined 2026: building, budgeting, and governing" by Priya Nair, and "Do your AI agents need an org chart?" by Tomas Lindqvist. Each card has a labelled placeholder cover box, a category eyebrow such as Product or Research, the headline, and the author name. Hovering deepens the headline colour using the measured colour transition. A quiet "Visit the blog" link sits at the section edge.

## Footer

The footer is dense and organised. A top row repeats the wordmark and the two calls to action, Start for free and Book a demo. Below, five columns of links are headed Platform, Capabilities, Audience, Resources, and Company. Platform lists Anvilpanel OS, Build, Launch, Scale, and Govern. Capabilities lists AI app security, App generation, AI primitives, App builder, Mobile apps, Workflows, Database, External apps, and Self-hosting. Audience lists Data, Engineering, Operations, Financial services, Manufacturing, Enterprise, and Startups. Resources lists Use cases, App gallery, Integrations, Blog, Customer stories, Videos, Resource hub, Documentation, Anvilpanel University, Templates, and Events. Company lists About, Careers, Partners, and Newsroom. A bottom bar carries Terms of use, Privacy policy, Security, Trust centre, Report abuse, Changelog, Status, and Site map, followed by a copyright line for Anvilpanel with the current year. Footer links are small, muted, and darken on hover. A contact line may read hello@anvilpanel.example.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not listed is not recorded. Durations are milliseconds. Consent, loader, spinner, and chat artefacts are excluded from these rows.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Hero headline | Fade in while rising from a one-rem offset | 400 ms | cubic-bezier(0.24, 0.01, 0.36, 1) |
| Page load, 200 ms delay | Hero supporting copy | Fade in | 400 ms | cubic-bezier(0.24, 0.01, 0.36, 1) |
| Page load, 400 ms delay, then 500, 600, 700 ms for later items | Hero actions | Fade in while rising, staggered | 400 ms | cubic-bezier(0.24, 0.01, 0.36, 1) |
| Idle loop | Composer placeholder text | Shimmer sweep across the placeholder | 3000 ms | linear |
| Idle loop | Composer input text area | Slower shimmer sweep | 6000 ms | linear |
| Idle loop | Composer gradient border | Gradient border pulse through its keyframes | 18000 ms | cubic-bezier(0.72, 0, 0.12, 1) per keyframe |
| Hover | Composer gradient frame | Opacity and inset change as the frame expands slightly | 200 ms | cubic-bezier(0.72, 0, 0.12, 1) |
| Scroll into view | Section panels and proof cards | Opacity fade | 500 ms | cubic-bezier(0.12, 1, 0.72, 1) |
| Scroll into view | Headlines and column blocks | Translate settle into place | 500 ms | cubic-bezier(0.12, 1, 0.72, 1) |
| Hover | Navigation and card links | Transform nudge | 200 ms | cubic-bezier(0.12, 1, 0.72, 1) |
| Hover | Buttons and cards | Border colour deepening on all four sides | 300 ms | cubic-bezier(0.72, 0, 0.12, 1) |
| Hover | Buttons and list rows | Background colour change | 300 ms | cubic-bezier(0.72, 0, 0.12, 1) |
| Hover | Card and article headlines | Text colour change | 400 ms | cubic-bezier(0.72, 0, 0.12, 1) |
| Expand or collapse | Governance detail rows | Grid rows open with opacity | 500 ms | cubic-bezier(0.12, 1, 0.72, 1) |
| Idle loop | Composer caret | Blink | 1000 ms | step-end in the stylesheet; rendered as linear in capture |
| Script-driven reveal | Unnamed reveal elements | WAAPI reveal | 600 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Script-driven reveal | Secondary reveal elements | WAAPI reveal | 700 ms | ease-out |
| Hover | Small overlay and lightbox-style panels | Opacity fade | 240 ms | ease-out |
| Hover | Compact controls | Opacity fade | 150 ms | cubic-bezier(0.12, 1, 0.72, 1) |
| Idle loop, stylesheet only | Customer name marquee | Translate to negative fifty percent, repeating | 20000 ms | linear |
| Idle loop, stylesheet only | Badge gradient | Background position shift | 2000 ms and 10000 ms variants | linear |
| Idle loop, stylesheet only | Search placeholder roll | Placeholder lines roll upward | 2400 ms | linear |

Reduced motion disables the hero entrance, shimmer, marquee, caret blink, and gradient pulse. No other entrance choreography is recorded; do not invent parallax, scroll-jacking, or cursor-following effects.

## Responsive

Measured breakpoints cluster at 640, 768, 1024, 1280, and 1440 pixels, with additional refinements near 400, 1011, 1200, and 1920 pixels. At desktop width the navigation shows all centre items, the three build cards sit in one row, proof cards form a multi-column grid, and the footer shows five columns. Below roughly 1024 pixels the build cards and proof grid drop to two columns and side-by-side sections stack with the placeholder panel after the copy. Below 768 pixels the navigation collapses behind a menu button, the hero headline steps down and wraps to more lines, starter chips wrap, cards stack in one column, the footer columns wrap to two and then one, and the composer keeps its bottom row usable with larger touch targets. The announcement strip text truncates gracefully rather than pushing the page sideways. Horizontal scrolling must never occur at 390 pixels wide; the marquee is clipped by its container. Mobile rendering was captured at 390 by 844 and desktop at 1440 by 900, so both ends of the range are verified, while intermediate widths follow the breakpoint rules above.

## What does not exist

There is no pricing table on this homepage, no checkout, no real sign-in, no working prompt execution, no live data connection, no chat widget, no cookie or consent banner, no newsletter modal, no video player beyond a labelled placeholder, and no photography. Dropdown menus, the Ask AI pill, and the composer are presentational: they may open, focus, and accept typed text, but they must not send anything anywhere. Customer logos are fictional text names, not images. Statistics are fictional copy, not claims to verify.

## Build

Build semantic HTML with a header, main, and footer, one h1 in the hero, and h2 headings for each major section. Use CSS custom properties for the seven palette colours, spacing, radii, and the measured easing curves. Implement the composer shimmer, gradient border pulse, caret blink, marquee, and hero entrance as CSS keyframes with the exact durations in the motion table. Use an intersection observer only to add a visible class for the measured opacity and translate reveals, with content visible by default when scripting is off. Keep placeholder panels as bordered boxes with centred captions and simple internal rows, pills, and bars. Ensure focus states are visible with the steel-blue accent, buttons are real buttons, links are real links pointing to in-page anchors or example-domain addresses, and the menu button exposes its expanded state. Test keyboard order through the announcement bar, navigation, composer, and footer.

## Verify

Check that the page contains exactly the seven listed hex colours and no others, that no real brand or vendor name appears, that every contact address uses the example form, and that placeholder boxes are labelled. Confirm the hero entrance completes with content fully visible, the shimmer and gradient pulse loop without layout shift, hover states use the measured 200, 300, and 400 millisecond timings, reveals use 500 milliseconds, and reduced-motion settings stop all loops. Resize through 1440, 1024, 768, and 390 pixel widths and confirm there is no horizontal scroll, the navigation collapses correctly, cards stack, and the footer remains readable. Finally, disable JavaScript and confirm all copy, cards, and footer links remain present and legible.
