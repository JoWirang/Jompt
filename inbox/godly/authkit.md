---
title: Keyhaven Identity Platform
sourceUrl: https://www.authkit.com
siteType: SaaS & Dashboard
author: tole
tags: identity-platform, sign-in, developer-tools, enterprise, landing-page
---

# Keyhaven Identity Platform

## Role

You are a front-end developer building a single long marketing page for Keyhaven, a fictional identity platform for software teams. The product gives an application hosted sign-in pages, passwords, passkeys, multi-factor checks, social sign-in, organizations, role-based permissions, enterprise single sign-on, directory sync, abuse protection, and a sanctioned way for software agents to act for a user. The audience is technical: founders, product engineers, and platform teams deciding whether to build sign-in themselves or adopt a ready platform. The page must therefore read like precise product documentation that happens to sell — dense feature lists, small interface mockups, a terminal panel, member tables, session lists, permission matrices, and plainly stated pricing — rather than like a lifestyle advertisement.

Build exactly one page, in this order: a slim top navigation; a hero with a short headline, one supporting sentence, two calls to action, a row of fictional customer wordmarks, and a layered composition of sign-in interface cards; a three-column feature index; an install-with-an-agent section with a terminal panel and three supporting points; a customization section with three options; a platform section covering organizations, enterprise identity providers, role-based access, and abuse protection; an agents section with three cards; a reliability band with an uptime figure and compliance labels; three testimonials; a pricing statement; a frequently-asked-questions accordion; a closing call to action; and a multi-column footer. Add no page beyond this one, no checkout, no working account system, and no real sign-in: every form, button, and link is inert or points to an in-page anchor or a .example address.

All brand names, company names, people, prices, statistics, and copy in this prompt are fictional and must be used as written. Do not substitute real companies, real products, real people, or real contact details anywhere.

## Goal

The page should feel calm, light, and exact: an off-white ground, near-black ink, quiet grey secondary text, hairline borders, white cards with soft shadows, and one restrained indigo accent used sparingly for focus, links, and small highlights. Headlines are large, tight, and confident but never decorative; body copy is small and grey; labels, code, terminal text, and table metadata are monospaced. The visual interest comes from the product mockups themselves — stacked sign-in cards, a members table, a sessions list, a security panel, a permission matrix, a radar-style abuse panel — each built from real layout, borders, and text rather than pictures. Media that cannot be built from layout is a labelled placeholder box. Motion is measured and purposeful: a slow hero entrance, cards settling in with a glide, a shimmering setup sequence, navigation menus opening quickly, and small hover transitions. Anything whose timing is not recorded in §8A stays still. Load nothing external, embed no media files, and play no audio.

## Rules

- Use only the fictional brand, people, companies, prices, and copy in this prompt. Emails and links use .example addresses only, for example hello@keyhaven.example and https://docs.keyhaven.example.
- Keep colour to the seven measured hex values in §1. Every other colour need is described in words and derived from those values with opacity; do not introduce further hex values in gradients, shadows, borders, or placeholders.
- Describe type by character only. Do not name or load any proprietary typeface; use a generic humanist sans stack for interface and headlines and a generic monospace stack for code, labels, and metadata.
- Follow §8A for every animation and transition. Timings there are measured; anything absent is not recorded and must not be invented — leave it settled.
- Respect reduced-motion preferences: with reduced motion requested, all entrances, shimmers, sweeps, and loops are disabled and every element rests in its final state.
- Build no consent banner, cookie notice, popup, chat widget, award badge, or newsletter modal. The only overlays are the navigation dropdowns and the mobile menu.
- Interface mockups are static compositions of boxes, borders, and text. Their inputs accept typing visually but submit nowhere; their buttons do nothing.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: customer wordmark, plain text".
- Keep names, roles, prices, and figures consistent wherever they repeat across mockups, testimonials, pricing, and questions.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Off-white page ground: #fafafb
- White card surface: #ffffff
- Near-black ink for headlines and primary buttons: #161616
- Dark slate for terminal and dark panels: #2b333b
- Mid grey for secondary text: #60646c
- Pale grey hairline for borders and dividers: #e7e8ec
- Indigo accent for focus rings, links, and small highlights: #6366f1

Everything else is a word: success is a muted green, warning a soft amber, danger a muted red, and avatar fills are soft pastel tints, all produced from the palette with opacity or described without a value. Shadows are soft, low, and neutral grey, never coloured.

Type character: headlines and interface text use a clean humanist sans with tight letter spacing at large sizes, regular weight for body, medium for labels, and semibold only for headline emphasis and button text. The hero headline is very large — roughly three to four times body size on desktop — with a line height close to one. Section headlines are about half the hero size. Body copy is small, around fifteen to sixteen pixels, in mid grey with generous line height. Eyebrow labels above section headlines are tiny, uppercase, letter-spaced, and grey. Code, terminal lines, keyboard hints, table metadata, and status labels use a plain monospace at a smaller size. Buttons are small, medium weight, and sentence case.

Layout character: a centred column with a maximum width of roughly twelve hundred pixels and generous side padding; sections separated by large vertical space and occasional hairlines; cards with modest corner rounding, hairline borders, and soft shadows; feature lists with small check marks; tables with hairline row dividers and tiny uppercase column labels.

## §2 Top navigation

A slim bar fixed or sticky at the top, off-white and slightly translucent with a hairline bottom border. Left: a simple geometric keyhole mark drawn with shapes, beside the wordmark "Keyhaven" in semibold ink. Centre or left-of-centre: text links "Products", "Docs", "Customers", "Resources", and "Pricing", each small and grey, darkening on hover; "Products" and "Resources" carry a small chevron and open a dropdown panel listing fictional entries with one-line descriptions — for Products: "Hosted Sign-in", "Enterprise SSO", "Directory Sync", "Admin Portal", "Audit Logs", "Abuse Shield"; for Resources: "Guides", "Changelog", "Status", "Support". Right: a quiet "Sign in" text link and a dark pill or softly rounded button "Get started" with white text. On narrow screens the links collapse behind a menu button that opens a full-width panel with the same links stacked. Dropdown and mobile-menu opening motion is in §8A; link hover colour change uses the default transition in §8A.

## §3 Hero

Centred or left-aligned within the column, with generous top padding. A small eyebrow pill reads "Keyhaven Sign-in" with a tiny dot. The headline reads "The standard for modern sign-in" in near-black, tight and large. Beneath it, one grey sentence: "Ship sign-in in minutes, with no rewrite between your first customer and your largest. Free for your first million users." Two buttons follow: a dark primary "Get started" and a white secondary with hairline border "Read the docs". Below, a quiet row of six fictional customer wordmarks in grey plain text — "Northloop", "Fernway", "Castline", "Brightdock", "Alder AI", "Pinepost" — each a labelled placeholder wordmark, evenly spaced, low contrast.

The hero visual is a layered composition of interface cards on a very pale panel. The centre card is a hosted sign-in form for a fictional app: heading "Sign in to Northloop", an email field prefilled with ada@northloop.example, a dark "Continue" button, a divider reading "OR", two white social buttons "Continue with a search account" and "Continue with a work account", and a footer line "New here? Get started". Flanking cards, slightly smaller and offset, show: a multi-factor prompt "Enter the passcode from your authenticator app" with six empty code boxes and a "Verify passcode" button; a consent card "Northloop would like access to your Fernway account" listing profile access with "Allow access" and "Cancel" buttons and a line "Signed in as ada@northloop.example"; and a members list with five fictional people, initial avatars, .example emails, and Admin or Member role tags. Cards enter with the measured centre and side card motion in §8A, over a background that fades and settles first. No photograph is used; every card is layout and text.

## §4 Feature index

Section headline: "Every sign-in feature. Already shipped." Below, three columns, each with a small heading and a check-marked list. Column one, "Ship sign-in fast": "Passwords, passkeys and multi-factor checks", "All major social sign-in providers", "Organizations", "Role-based access control", "Sign-in for software agents", "Bot and abuse protection", "User waitlist". Column two, "Sell to enterprise": "Single sign-on with SAML and OIDC", "Directory sync", "Fine-grained access control", "Self-serve identity-provider setup", "Per-organization sign-in config", "Audit logs", "Entitlements". Column three, "Customize and scale": "Drop-in interface widgets", "API keys", "Feature flags", "Analytics", "User impersonation", "Third-party integrations", "Localization". Check marks are small and grey-green in words; list text is small grey with ink headings. Columns are separated by hairlines on desktop and stack on mobile.

## §5 Install with an agent

Headline: "Integrate in minutes with an agent." Supporting copy explains, in fictional terms, that running one command lets a coding agent detect the framework, install the library, write the sign-in routes and middleware, and run the build to check the result. A dark slate terminal panel shows monospaced lines: a prompt line "npx keyhaven@latest integrate", then stepped status lines with diamond markers — "Detecting framework / App Router", "Setting up sign-in / Login, session, and middleware", "Environment configured", "Validating integration / Validation passed", and a final filled-diamond line "Integration complete". Beside or below the terminal, three short points with headings: "Framework-aware" naming framework styles generically ("the major web frameworks, plus ten more"), "No account needed" explaining the installer can be tried before signing up, and "Customizable with plain CSS". A small mockup strip shows three outcomes side by side: a branded hosted page, a drop-in members widget, and a custom form, each a miniature card with a label. The terminal status text uses the measured shimmer in §8A while the sequence plays, then rests; do not loop the whole sequence indefinitely.

## §6 Customization

Headline: "Sign-in that feels like part of your app." Intro line: "Start with hosted pages that match your brand, or go as custom as your product needs." Three option cards. "Branded hosted pages": logo, colours, fonts, and custom CSS on your own domain, in many languages; the card shows a miniature sign-in form with a colour-swatch row and "Aa" type samples in several weights. "Drop-in widgets": ready components for user management, profiles, sessions, and switching organizations; the card shows a sessions list — "Sessions, five active devices" with rows for a laptop browser marked Current, a phone browser two hours ago, a desktop browser yesterday, a tablet last week, and a second laptop two weeks ago — plus a security panel listing passkeys, an authenticator app, email codes, password, and recovery codes with small status words. "Headless via API": design every screen yourself and call the user-management API directly; the card shows a custom welcome-back form with email and password fields, a "Continue" button, a "Forgot your password?" link, and a monospaced caption naming a fictional function call. Cards have hairline borders, white ground, and small grey descriptions under ink headings.

## §7 Platform: organizations, enterprise, roles, abuse

Headline: "More than a login box. A complete identity platform." Intro: "Authentication, user management, access control, and business infrastructure unified in one platform." Four feature blocks, alternating text and mockup on desktop.

Organizations: eyebrow "Orgs", heading "Business-first by design", copy about identity built around organizations from day one, multi-tenant architecture, per-organization sign-in policies, and admin controls already in place. Mockup: two organization cards, "Organization A" and "Organization B", each listing toggles or tags — "Email codes", "Passkeys", "SSO required", "Multi-factor required" — with different states per card.

Enterprise: eyebrow "Enterprise authentication", heading "Support every identity provider", copy about saving months integrating single sign-on and directory sync while customers connect their own provider through a self-serve admin portal without support tickets. Mockup: a seven-step setup checklist — "Add custom SAML", "Enter connection details", "Upload identity package", "Enter service provider", "Configure attributes", "Configure user applications", "Confirmation" — with the first steps checked.

Roles: eyebrow "RBAC", heading "Secure and flexible role-based access", copy about defining roles and permissions once, assigning them per organization, and reading them from the session for every access check. Mockup: a permission matrix for a fictional company "Northloop, Inc." with role columns Admin, Member, Viewer and rows "View projects", "Edit projects", "Manage billing", "Invite members", check marks filling the Admin column and thinning across Member and Viewer, plus role counts beside the role names.

Abuse: eyebrow "Shield", heading "Stop abuse before it reaches your app", copy about blocking credential stuffing, bots, and disposable sign-ups before they create accounts. Mockup: a dark or pale panel with a radar-style sweep — concentric rings, a rotating sweep wedge, and small blips that ping as the sweep passes — beside a short list of blocked attempts with reasons in words. Radar motion timings are in §8A, including the measured sweep period; do not substitute a different duration.

## §8 Agents

Headline: "Ready for your users, and their agents." Intro explains that agents are becoming how people discover and use software, and that the platform gives them a sanctioned way in on the same users, organizations, and roles. Three cards. "Agent connections": connect any agent client with fully managed authorization that keeps up with the open specification; mockup is a consent card "Fernway would like access to your Northloop account" with Allow and Cancel buttons. "Agents that act for a user": mint short-lived, revocable tokens capped by the user's own permissions, built on existing roles with no second system; mockup shows "Ada's research agent", "On behalf of ada@northloop.example", a five-minute expiry, and permission rows. "Sign-up built for agents": agents register through a published machine-readable file the platform can host; mockup is a small chat-like transcript — "Set up Northloop for me", "Reading the registration file", "Registering", "Done — registered with ada@northloop.example". Each card ends with a quiet text link ending in .example.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Rows below are measured; anything not listed is not recorded and must rest settled. Durations are milliseconds.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Hero background panel | Fade in and settle | 1800 | cubic-bezier(0.33, 1, 0.68, 1), backwards fill |
| Page load | Hero background panel | Opacity fade | 800 | linear, backwards fill, runs with the row above |
| Page load | Hero headline and copy | Rise and fade in | 1100 | cubic-bezier(0.33, 1, 0.68, 1), backwards fill, staggered delays of 100, 200, 300, and 400 across the lines |
| Page load | Hero headline and copy | Opacity fade | 600 | linear, backwards fill, same 100 to 400 stagger |
| Page load | Hero supporting elements | Fade in | 400 | backwards fill; easing not recorded |
| Page load | Centre sign-in card | Settle in from offset | 1100 | ease-out cubic character, 500 delay, backwards fill |
| Page load | Centre sign-in card | Fade in | 550 | ease-out cubic character, 500 delay, backwards fill |
| Page load | Side interface cards | Glide in from offset | 1800 | smooth glide character, 250 delay, backwards fill |
| Page load | Side interface cards | Fade in | 900 | smooth glide character, 500 delay, backwards fill |
| Page load | Small hero card | Fade in | 400 | 200 delay, backwards fill |
| Setup sequence | Terminal status text | Shimmer sweep across text | 900 | cubic-bezier(0.22, 1, 0.36, 1) |
| Setup sequence | Setup card layout | Reflow settle | 420 | cubic-bezier(0.22, 1, 0.36, 1), both fill |
| Setup sequence | Setup card surface | Shimmer | 1550 | ease-in-out, infinite while sequence plays |
| Setup sequence | Setup spinner | Rotate | 900 | linear, infinite while sequence plays |
| Navigation | Dropdown panel | Open: fade and rotate from tilted | 250 | easing not recorded |
| Navigation | Mobile menu panel | Open: fade and scale from slightly small | 200 | easing not recorded |
| Hover / focus | Links, buttons, bordered controls | Colour, background, border, fill, and stroke change | 150 | cubic-bezier(0.4, 0, 0.2, 1) default transition |
| Hover | Cards with rounded corners | Border radius change | 220 | easing not recorded |
| Ambient | Abuse radar sweep and blips | Rotating sweep; blips detect and ping in sync | 10000 | linear, infinite; blip detect and ping share the same 10000 period, staggered by delays of 940, 1060, 2260, 2380, 3560, 3680, 4420, and 4540 |
| Ambient | Radar layers on entry | Layer settle in | 1000 | cubic-bezier(0.72, 0.01, 0.16, 1.01), both fill, layer delays of 0, 150, 300, and 450 |
| Ambient | Pending status dots in the setup sequence | Soft pulse | 2000 | linear, infinite while the sequence plays |
| Hover / focus | Navigation links and secondary controls | Colour, background, border, opacity, and translate change | 200 | cubic-bezier(0.4, 0, 0.2, 1) |
| Navigation | Dropdown chevron | Rotate as the panel opens | 250 | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll | Section reveals | not recorded | not recorded | leave sections settled; do not invent a reveal |
| Hover | Feature and option cards | not recorded | not recorded | no lift or shadow animation beyond the default transition |
| Accordion | Question rows opening | not recorded | not recorded | open without invented height animation, or use the default transition only |

Script literals also contain short durations in the 80 to 860 range for interface micro-interactions and repeated reduced-motion checks; where a specific element could not be tied to a literal, the timing is not recorded above. Honour reduced-motion preferences by disabling every row.

## §9 Reliability and testimonials

A quiet band: eyebrow "Reliability" and "Security", headline "Built to protect every login. Proven to stay online." A large figure "99.99%" with the label "Historical uptime", beside text links "Trust center", "Status page", and "Enterprise SLA", and a row of compliance labels in small bordered pills described generically as audit and privacy labels. Below, three testimonial cards with fictional quotes: a co-founder of a fictional editor company praising faster login times and a better-looking sign-up page; a co-founder of a fictional writing tool citing reliability at eighteen million users across enterprise single sign-on and passwordless sign-in; and a founding engineer of a fictional integrations company saying the agent authorization shipped in two weeks. Each card shows the quote in ink, then a fictional name, role, and company in grey, with an initial avatar. No logos or photographs; company names are plain text.

## §10 Pricing

Eyebrow "Pricing". Headline: "Your first million users, for free." Copy: "Launch and grow without watching the meter. You pay nothing until you pass a million monthly active users, and staging environments are never billed." A simple two-row price table with hairlines: "First 1M monthly active users — Free" and "Each additional 1M monthly active users — $1,900/mo" as a fictional figure. A quiet link "View pricing" points to a .example address. No tier cards, no toggle, no checkout.

## §11 Questions

Headline: "Frequently asked questions." An accordion of seven fictional questions with short answers: what is included; what is free and what is billed separately; whether existing users can be migrated with password hashes; whether a custom interface can replace the hosted page; whether each customer can have different sign-in requirements; how much the hosted experience can be customized; and how to get started. Answers are two to four grey sentences each, consistent with the pricing and feature sections, ending where relevant with a .example link. Rows are separated by hairlines with a chevron or plus indicator; only one answer needs to open at a time. A closing line offers "Still have questions? Talk to an expert" with a .example link.

## §12 Closing and footer

Closing block centred: headline "Start building today." One grey line: "The sign-in layer trusted by fictional teams at Northloop, Fernway, and Castline is ready for your app too. What will you build?" Buttons repeat the hero pair: dark "Get started" and white "Read the docs". Footer: the keyhole mark and wordmark, then four link columns — Products (Hosted Sign-in, Enterprise SSO, Directory Sync, Admin Portal, Audit Logs, Multi-factor, Role-based Access, Abuse Shield), Developers (Documentation, Changelog, API status), Resources (Blog, Guides, Podcast, Pricing, Startups, Support plans, Enterprise SLA), Company (About, Customers, Careers, Security, Brand, Legal, Trust center, Contact). Bottom row: a fictional copyright line for Keyhaven, Inc. and plain-text social links, all .example. Footer text is tiny and grey on the off-white ground with a hairline above.

## Responsive

Desktop and mobile layouts were both considered. On desktop the column is wide, feature index and option cards sit in three columns, platform blocks alternate text and mockup, and the hero cards overlap in a layered composition. On mobile, around 390 pixels wide, everything stacks in one column: navigation collapses to a menu button, hero headline shrinks, buttons may stack full width, customer wordmarks wrap, hero cards stack with the centre sign-in card first and side cards below at full width, feature columns and option cards stack, permission matrix scrolls horizontally inside its card if needed, terminal text wraps or scrolls within its panel, testimonial and question sections stack, and footer columns wrap two per row. No content is hidden on mobile except the inline navigation links, which move into the menu panel. Touch targets stay at least roughly forty-four pixels tall.

## What does not exist

No real sign-in, account creation, password handling, or session. No checkout, payment form, or pricing toggle. No blog, documentation pages, customer pages, or second page of any kind. No photographs, video, audio, maps, or embedded external media. No consent banner, cookie notice, popup, chat widget, or newsletter modal. No search box. No dark-mode toggle is specified; the dark terminal and radar panels are dark within the light page. No invented scroll reveals, parallax, marquee, cursor effects, or page transitions beyond §8A.

## Build

Build one self-contained page with semantic landmarks: header navigation, main sections in the order specified, and footer. Use layout, borders, and text for every mockup; use labelled placeholder boxes only where a wordmark or avatar would otherwise be an image, and prefer initial avatars drawn with shapes and letters. Keep the seven measured hex values as the only hex values in the code. Use generic sans and monospace stacks; load no external fonts, scripts, styles, or media. Make dropdowns, the mobile menu, and the question accordion work with buttons and expanded state attributes, keyboard reachable, with visible indigo focus rings. Forms are inert: prevent submission, keep entered text local, and never send anything anywhere. All links use in-page anchors or .example addresses.

## Verify

Check the page at a wide desktop width and at roughly 390 pixels wide: navigation collapses correctly, hero cards layer on desktop and stack on mobile, no horizontal page scroll, terminal and matrix stay inside their cards. Confirm only the seven palette hex values appear, no proprietary font is named or loaded, every email and external link ends in .example, and no real brand, person, or company name appears anywhere. Confirm each §8A row plays with its measured duration and that nothing else animates; with reduced motion requested, everything rests settled. Confirm the accordion, dropdowns, and mobile menu open and close by keyboard, focus is visible, and no banner, popup, or chat widget appears. Confirm names, prices, and figures match across hero, mockups, testimonials, pricing, and questions.
