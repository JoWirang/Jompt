---
title: Northloop — The Revenue System That Works Overnight
sourceUrl: https://attio.com
siteType: SaaS & Dashboard
author: tole
tags: saas, crm, ai-agents, dashboard, landing-page
---

# Northloop — The Revenue System That Works Overnight

## Role

You are a senior product designer and front-end engineer building a single, dense, light-themed marketing page for a fictional customer-relationship platform whose selling point is autonomous software agents that prospect, enrich, route, forecast, and retain accounts around the clock. The page must feel like a working product surface, not a brochure: almost every section contains a believable miniature of the application itself — tables, pipeline boards, chat panels, workflow diagrams, charts, and email drafts — rendered as labelled placeholder boxes and structured mock interface elements rather than photographs.

## Goal

Recreate the structure, rhythm, and visual character of the reference homepage with entirely fictional branding, people, companies, copy, and numbers. A visitor should understand within one screen that this is a revenue platform run partly by agents, then scroll through five numbered work motions, a self-building onboarding story, a shared-context story, a signals story, a developer story, a scale story, customer proof, a changelog, and a closing call to action above a large multi-column footer. Every call to action points to a placeholder address such as https://northloop.example/start or hello@northloop.example.

## Rules

- Use only the fictional brand name Northloop and invented company, person, and product names. No real company, product, person, or domain names anywhere.
- All links and email addresses use the .example suffix, for example https://northloop.example/pricing and sales@northloop.example.
- Media is shown as labelled placeholder boxes describing what belongs there, for example a grey box labelled "Placeholder: product table with scored company rows". Never hot-link real imagery and never draw a real logo.
- Do not build a cookie banner, consent bar, privacy pop-up, or newsletter modal of any kind.
- Keep the page light, flat, and hairline-ruled. Depth comes from one-pixel borders and very soft shadows inside the mock product panels, never from gradients across whole sections, glassmorphism, or heavy drop shadows.
- Motion must respect a reduced-motion preference: looping ambient animation stops entirely when that preference is set.
- Numbers, prices, scores, dates, and statistics in the mock panels are invented and internally consistent.

# Replica Specification

## §1 Palette and type

The palette is a cool neutral system with one confident blue accent and small, strictly functional status colours. Measured values, seven at most, are: near-black ink #101112 for the darkest text and the primary dark button; charcoal #242629 for body text inside product panels; hairline grey #e6e7ea for the ubiquitous one-pixel rules and table dividers; pale panel grey #eeeff1 for the subtle background behind mock interfaces; signal blue #266df0 for links, focus rings, the small square send button, and active states; fresh green #00d17e for healthy scores, positive deltas, and completed workflow steps; and amber #f5a300 for warnings, at-risk markers, and pending states. Everything else is described in words: pure white page background, slightly darker white cards, mid-grey secondary text, a soft red reserved for risk dots and failed-payment notes, a muted violet for one chart series, and pale tints of blue, green, and violet behind small pills and callouts. Colour is never decorative at section scale; it appears inside the product miniatures and in tiny status dots, score pills, and chart lines.

Typography is a clean neo-grotesque sans throughout, in regular, medium, semibold, and bold weights, with a matching display cut for large headlines: tight letter-spacing, balanced line breaks, and a line-height near 1.15 for headings. Body copy is a comfortable 16 to 18 pixels in mid-grey, while the mock interfaces use much smaller text, roughly 12 to 14 pixels, to feel like real software. A monospace face appears only inside terminal and code-flavoured panels, for commands, tool calls, and query results. One restrained serif italic accent may be used for a single quoted testimonial, set large with generous leading. Headline sizes step down predictably: an oversized hero line, large section statements around 40 to 56 pixels, card headings near 24 pixels, and small caps-style eyebrow labels above several sections.

Layout is a centred column with wide side gutters expressed as fractions of the width, divided by continuous hairlines. Sections are separated by full-width rules, and many interior blocks sit in two-column grids split by a vertical hairline, so the whole page reads like a well-kept ledger or spreadsheet grid. Corners are modestly rounded on cards and panels, fully rounded only on pills, avatars, and status dots.

## §2 Header and announcement bar

A slim announcement strip sits above the header, carrying one short launch message with a small arrow, for example "Encore Week — five launches in five days", linking to https://northloop.example/encore. Below it, a sticky white header with a hairline bottom border holds, from the left: a small square logo placeholder box beside the word Northloop; a primary navigation with grouped menus labelled Platform, Resources, Company, Customers, and Pricing; and on the right a quiet "Sign in" link and a dark pill-shaped "Start for free" button. The Platform menu, when opened, is a wide panel of grouped links with one-line descriptions: a context group (shared context layer, data model, enrichment, call intelligence, reporting), an orchestration group (ask anything, workflows, custom agents, web research agent, outreach sequences), and an ecosystem group (connectors, apps, developer platform). Menu entries are fictional throughout. On narrow screens the navigation collapses behind a menu button; the sign-in link and primary button remain visible as long as space allows.

## §3 Hero

The hero is left-aligned inside the ruled column, with generous top padding. A small eyebrow line offers a content link such as "Revenue lessons from working operators, and more". The headline is a short, confident statement in the display face, for example "Welcome to overnight revenue." Beneath it, one sentence of supporting copy explains that the platform builds pipeline, advances deals, and grows accounts around the clock. Two calls to action follow: a dark primary button, "Start for free", and a quieter outlined button, "Talk to sales". To the right of, or directly below, the copy sits a layered product collage made of three overlapping placeholder panels: a meeting transcript card with two speakers, timestamps, and short invented dialogue about moving off spreadsheets; a team-chat card where a colleague asks which deals to focus on today and the product answers with two named accounts and reasons; and a small terminal card showing a typed instruction, a list of three executed commands, and a one-line result. The panels overlap slightly, have white backgrounds, hairline borders, soft shadows, and tiny avatars shown as initial circles. No photograph and no illustration is used; the product itself is the hero image.

## §4 The five motions

A large section statement introduces the core story: "The intelligent system that never sleeps. Picks up leads at 2am. Catches renewals before they slip. Hands you the answer before you ask." On desktop this section uses a two-column arrangement: a sticky left rail listing five numbered motions — Build pipeline, Convert leads, Run sales motions, Forecast revenue, Retain and expand — and a right column of five stacked articles, one per motion, separated by hairlines. The active item in the left rail is dark while the others sit in muted grey, and the colour change is animated as described in the motion table. On mobile the rail becomes a simple stacked list above the articles.

Each article has a heading of two parts, a bold claim followed by a grey continuation sentence, then a wide, pale-grey stage containing a centred mock interface panel, then one or two small supporting cards beneath.

The first article, Build pipeline, shows a companies table: column headers for company, fit score, owner, and a research-agent note; eight invented company rows with scores in the high eighties and nineties, owner names, and one-line signals such as "Opened 40+ revenue roles" or "Raised a new funding round"; an email-draft card overlapping the table's lower edge, addressed to an invented person, with subject line, two-sentence body tying a new role and funding to faster hiring, and Discard and Save draft buttons. A small caption card reads "Free your reps to sell" with a sentence about agents handling research and busywork.

The second article, Convert leads, shows a workflow diagram built from connected rounded nodes: a trigger node "Record created", a web-research enrichment step, a scoring step, a branching decision "Route lead by segment" with True and False paths, and two enrolment nodes for enterprise and small-business sequences. Connector lines are hairlines with small dots. Beside it, an "Ask something" prompt bar with a blue square send button and a short list of accounts ready for outreach, each with a one-line reason.

The third article, Run every motion, shows a pipeline board with five stage columns — Discovery, Demo, Proposal, Negotiation, and a fifth stage — each holding one or two deal cards with an invented company name, a date, a currency amount, an owner initial, a next-step line, and an age in days. Two supporting cards sit below: one about catching changes to a deal, with a contact card showing an invented name, role, and an address such as m.osei@brightfern.example; and one about skipping the review scramble, containing a chat answer that lists two at-risk deals with amounts, close dates, and reasons.

The fourth article, Forecast revenue, shows an analytics answer panel: a typed question asking for the week's expected closed-won value, a note that two tools were used, an attributes search line, a query line reporting rows scanned in a few seconds, and a small code-style result block. The heading addresses the people who own the number and promises answers in seconds, from weekly forecast to performance by rep.

The fifth article, Retain and expand, shows two chart cards side by side: a book-size bar chart split by two regions across five quarters, and an account-health line or area chart with Healthy, Watch, and At risk series across five months. Below them, a ranked list of the top accounts at risk with invented annual values, risk signals, owner tier, and a concrete action for today, each row marked with a small red or amber dot. Two further cards show account-change signals, such as a champion changing roles or a renewal date approaching, and two suggested emails, one offering more seats after a usage jump and one ahead of a renewal, each with initial avatars and a short body.

A faint radar motif sits behind the first article's stage: two concentric rings whose opacity gently breathes, with a small marker bobbing a few pixels up and down. It is decoration only and must not distract from the table.

## §5 Self-building onboarding

A section headed "Live from day one" explains that connecting an inbox and calendar lets the platform learn the business and build itself around it before the first agent works. The visual is a person-record panel: a left column with name, description, email address at an .example domain, location, and company; a row of tabs for overview, activity, emails, notes, tasks, files, calls, and deals with counts; a highlights paragraph summarising the person's initiative; an upcoming meeting line; and an activity feed with three timestamped entries. A compose-email button sits at the top of the panel. The whole panel is a labelled placeholder composition, not a screenshot.

## §6 Shared context and signals

A statement section declares this the only platform with a shared context layer, followed by four short proof points in a grid: it logs itself, capturing emails, calls, product, and billing automatically; your tools finally talk, always in sync; it gets to know you, so each play is sharper; and ask, and it is there, any record and any answer in a second. Below, a tabbed or stacked trio of large panels covers Signals ("All of the signals, none of the noise. Ready to act on."), Context ("Emails, calls, records, product usage, connected tools. All live."), and Ecosystem ("Wherever you work — browser, inbox, chat, terminal, agents."), each with a "See more" link to an .example address and a wide placeholder stage showing an abstract arrangement of connected record cards. A following block, "Your whole stack, connected", shows a row of invented integration name plates as labelled placeholder boxes and an "Explore the ecosystem" link.

## §7 Developer platform and scale

A developer section headed "SDK. API. Connectors. Build anything on Northloop." pairs a short paragraph and a "View docs" link with a terminal-style placeholder panel showing invented commands and responses in monospace. A single large testimonial follows, set in the serif italic accent, attributed to an invented head of business operations at an invented company, saying that opening the product instantly felt like the next generation of its category. Then a scale section, "Run at any scale. Production-grade for your team and agents.", presents four large statistics in a ruled row, for example tens of millions of tool calls per month, billions of interface requests per month, tens of thousands of active customer agents, and millions of emails synced per day. All figures are invented.

## §8 Customers, changelog, and closing call to action

A customer section states "Trusted by 36,000+ customers. From first agent to enterprise scale." with a "Read more" link and a row of invented customer name plates as placeholder boxes, followed by one featured story card with a category label, a bold result such as "83% faster lead triage", and a one-line summary of how an invented company turns product signals into revenue. A changelog section, "Better as you grow. New features every week to keep pace with you.", lists three dated entries with short titles and one-line descriptions, a "View all" link, and a subscribe line offering product updates by email with an input and button that submit nowhere. The closing section is a large centred statement, "Overnight revenue runs on Northloop.", with the same pair of calls to action as the hero, "Talk to sales" and "Start for free", above the footer.

## §9 Footer

The footer is a wide, hairline-ruled grid of link columns with small bold headings: Platform, Company, Import from, Northloop for, Apps, and Resources. Entries are short fictional labels such as Refer a team, Changelog, Browser extension, Mobile apps, Customers, Announcements, Engineering blog, Careers, About, Manifesto, Brand, Become a partner, spreadsheet and competitor imports described generically, Startups, Deal flow, chat and forms and payments apps described generically, Startup program, Help center, Developers, System status, Hire an expert, Downloads, and Trust Center. Every link points to an .example address. A bottom row carries a copyright line for the fictional company, links to a services agreement and privacy policy, and a language or region selector shown as a placeholder. There is no cookie-settings control and no consent control anywhere in the footer.

## §8A Motion Table

Every row below was measured in a CDP animation capture of the reference homepage at desktop and mobile sizes; no timing here comes from a stylesheet reading or a live impression.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load and reveal | Headline, supporting copy, and content panels | Fade and rise into place, staggered by a growing per-item delay | 600 ms, delays from 0 to 450 ms | cubic-bezier(0, 0, 0.58, 1) | CDP capture, desktop and mobile |
| Page load and reveal | Larger content panels | Slower fade and rise, arriving after the first group | 900 ms, delays from 450 to 1500 ms | cubic-bezier(0, 0, 0.58, 1) | CDP capture, desktop and mobile |
| Reveal | Section panels and cards | Fade and settle | 425 ms | cubic-bezier(0.33, 1, 0.68, 1) | CDP capture, desktop and mobile |
| Reveal | Section panels and cards | Fade and settle, lightly staggered | 595 ms, delays of 0, 102, and 153 ms | cubic-bezier(0.33, 1, 0.68, 1) | CDP capture, desktop and mobile |
| Reveal | Section panels and cards | Fade and settle | 680 ms, delays of 0 and 238 ms | cubic-bezier(0.33, 1, 0.68, 1) | CDP capture, desktop and mobile |
| Entrance | Mock interface panels | Fade in while sliding up from slightly below | 500 ms, delays of 0, 120, 240, and 360 ms | ease | CDP capture, desktop and mobile |
| Entrance | Small floating panel | Fade in while sliding up from below | 200 ms | cubic-bezier(0, 0, 0, 1) | CDP capture, desktop and mobile |
| Ambient loop | Radar rings behind the pipeline stage | Opacity breathing between faint and slightly stronger, the two rings offset from each other | 3600 ms, repeating, delays of 0 and 400 ms | ease-in-out | CDP capture, desktop and mobile |
| Ambient loop | Radar markers | Gentle vertical bob, each marker on its own period and offset | 3800, 4150, 4500, and 4850 ms, repeating, delays of 1000, 1650, 2300, and 2950 ms | ease-in-out | CDP capture, desktop and mobile |
| Ambient loop | Rolling signals list | Slow continuous vertical roll through the list | 24000 ms, repeating | linear | CDP capture, desktop and mobile |
| State change | Primary button | Colour and background shift; much faster while hovered or pressed | 300 ms normally, 50 ms in the hover and press state | cubic-bezier(0.2, 0, 0, 1) | CDP capture, desktop and mobile |
| State change | Centred stage column | Vertical translate shift as the stage changes | 550 ms | cubic-bezier(0.2, 0, 0, 1) | CDP capture, desktop |
| Ambient loop | Typing caret in the prompt and terminal panels | Blinking caret | 550 ms, repeating | ease-out | CDP capture, desktop and mobile |
| Reveal and state change | Small interface elements inside the mock panels | Short fades and shifts | 200, 250, 300, 340, 400, 500, 750, and 1000 ms depending on element | cubic-bezier(0.33, 1, 0.68, 1), ease-out, ease-in, or ease-in-out depending on element | CDP capture, desktop and mobile |

Anything not listed above, including menu open and close timing, tab switching, chart drawing, and typing effects beyond the caret blink, is not recorded and must not be assigned invented timings. Where a duration is given, reproduce it; where the table is silent, choose a restrained default and keep it subtle.

## Responsive

Desktop at 1440 by 900 is the primary composition: ruled centred column, sticky left rail for the five motions, two-column grids split by vertical hairlines, and mock panels shown at full size with small interface text. On mobile at 390 by 844 the header collapses behind a menu button, the hero stacks with the transcript, chat, and terminal panels full width, the five-motions rail becomes a stacked list above its articles, the mock stages shrink so the centred panel scales down rather than cropping its content, two-column card grids become one column, the statistics row wraps to two by two, and the footer columns wrap into two or three columns before stacking. Headline sizes step down, gutters narrow, and no horizontal scrolling is permitted; wide tables inside mock panels may clip at the stage edge with a soft fade, exactly as a scaled product miniature would. Touch targets for calls to action stay at least 44 pixels tall. Neither viewport was verified against a rendered reference for this specification, so treat both sizes as build targets to check, not as confirmed behaviour, and say so plainly in the delivery note rather than claiming either was checked.

## What does not exist

There is no pricing table on this page, no photograph of people or offices, no video player, no logo wall of real companies, no cookie or consent banner, no newsletter pop-up, no live chat widget, no dark-mode toggle, no search box in the header, and no form other than the changelog subscribe line. There are no real customer names, no real testimonials, no real integration logos, and no external links; every destination is an .example placeholder. The mock product panels are static compositions with at most the ambient and reveal motion described above; they are not a working application, and buttons inside them do nothing.

## Build

Build one self-contained page with semantic landmarks: header, navigation, main, one section per numbered block above, and footer. Use the palette and type character from §1, hairline borders for every rule and divider, and placeholder boxes with visible labels wherever media, logos, avatars, or charts would otherwise need assets; charts may be drawn with simple inline shapes using the status colours. Keep all copy fictional and consistent, all addresses on .example domains, and all statistics invented. Implement the motion table exactly where durations are given, stop ambient loops under a reduced-motion preference, and ensure keyboard focus is visible in the signal blue. The page must work with no network requests, no external fonts, and no external images.

## Verify

Check that the fictional brand appears consistently and no real brand, person, company, or domain name appears anywhere; that every link and email uses .example; that no cookie banner or consent control exists; that the five motions appear in order with their table, workflow, board, analytics, and chart compositions; that the header, hero, onboarding, context, signals, developer, scale, customer, changelog, closing, and footer sections are all present; that colours match the seven measured values with everything else in words; that motion timings match the table and nothing unrecorded has been given an invented duration; that the layout holds at desktop and mobile widths without horizontal scrolling; and that reduced-motion stops the ambient loops. Report any viewport or behaviour that could not be checked instead of claiming it passed.
