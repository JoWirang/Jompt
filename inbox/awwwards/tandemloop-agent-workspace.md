---
title: Tandemloop Agent Workspace
sourceUrl: https://www.micro.so/
siteType: Tech & SaaS
author: tole
tags: ai-agent, workspace, crm, automation, saas
---

# Tandemloop Agent Workspace

## Role

You are a front-end developer and motion designer rebuilding, from this specification alone, the homepage of a fictional AI work platform called Tandemloop. The product pairs an agent that carries out everyday office work with one calm workspace for mail, messages, meetings, customer records, projects and small custom tools. Build a single self-contained page that feels like a polished product tour rather than a brochure: a pale warm-grey ground, near-black warm ink, white layered product panels with soft shadows and hairline borders, one clear blue used for the primary action and for small live details, dense but tidy miniature interface mock-ups inside almost every section, and a small round-headed mascot character who peeks, points and carries boxes at section edges.

## Goal

The page must sell one idea in the first viewport — an agent does the work while one workspace keeps it organised — and then prove it in order: a full miniature product window under the hero headline, customer proof, the assistant and its surfaces, background automations, direct commands, skills and plug-ins, memory and context, native mail and messaging plus an integrations wall, a tour of the five core modules (records, inbox, meetings, projects, custom apps), one customer quote, a context graph, a developer section, scale and security cards, a walkthrough, a free guide, and a closing statement over a giant wordmark footer. Motion is part of the pitch — panels rise and settle, rows highlight, marquee rows drift, progress bars fill, cards lift on hover — but it must stay quiet, quick and measured, using only the timings recorded in §8A.

## Rules

- Build one homepage only. Navigation items (Product, Resources, Pricing, Careers) may point to in-page anchors or to placeholder routes on a `.example` domain; they must not navigate to any real site.
- Never replicate a consent banner or popup, age gate or newsletter modal. None is part of this design, and no such element may appear, slide in or be simulated.
- Media are labelled placeholder boxes only: a neutral panel with a small caption such as "Placeholder — customer logo" or "Placeholder — mascot illustration, waving", plus simple inline shapes for avatars, app tiles and the mascot. No external image, video or font files, and no real company logos or product screenshots.
- Colours: use only the measured palette in §1. The blue is the single accent; greens, ambers and reds appear only as tiny status dots, chart marks and theme-preview swatches described in words, never as section grounds.
- Type: describe and approximate the type character in §1; do not load or name any proprietary typeface. A system humanist sans stack, a system mono stack for code and labels, and a heavy rounded display treatment for one oversized wordmark moment are correct.
- Email and external links use `.example` addresses only, for example hello@tandemloop.example and https://social.example/tandemloop. Never use a real domain for fictional links, people or companies.
- The miniature interface mock-ups are the design. Build them from real text, rows, chips and panels at small sizes rather than pasting one large picture, so they stay crisp and can animate row by row.
- Respect `prefers-reduced-motion`: stop the marquees, progress bars, pulsing dots and scrubbed or looping movement, and show all content in its final state.
- Everything must remain usable with JavaScript disabled: content visible, tab panels readable in order, no element permanently hidden waiting for an animation trigger.
- Do not invent timings. Where §8A says "not recorded", choose a tasteful value in the same family as the recorded ones and do not present it as measured.

# Replica Specification

## §1 Palette and type

Measured palette (homepage HTML plus its own linked stylesheets only; at most seven values are listed, everything else is described in words):

- Layer white `#fff` — raised panels, product windows, cards and light text on dark grounds.
- Pale warm grey `#f5f5f5` — the page ground behind almost every section.
- Near-white `#fafafa` — the second layer: sidebar fills, inset wells and alternating card faces.
- Warm ink `#221f1c` — primary text, dark buttons and the darkest surfaces; it is a brown-black, never a blue-black.
- Warm stone `#797267` — secondary text, captions, timestamps and inactive navigation.
- Signal blue `#518bdb` — primary buttons, links, focus rings, the live dot and the colour a headline word shifts toward in one looping treatment.
- Mist grey `#f4f4f5` — muted fills, chips, hover washes and disabled surfaces.

Between these sit translucent layers described in words only: ink at roughly five and ten percent for hover washes and hairline borders, white at ten to twenty-five percent for glassy chips over dark panels, and soft ink shadows at roughly eight to fifteen percent under raised windows. A dark theme exists in the same system — charcoal layers stepping up from near-black, pale grey text, and a coral-red accent replacing the blue — and it surfaces on the page as theme-preview cards and a few dark panels rather than as a whole dark page. Status colours are tiny and functional: a fresh green for "hot" and online, amber for warnings, red for destructive actions, each used at dot or badge scale only. Gradients are rare and soft: a faint blue-to-transparent glow behind the hero window and gentle fades that melt the integrations wall and the marquee edges into the ground.

Type character: one friendly humanist sans carries everything, in regular, medium, bold and extra-bold weights. Display headlines are bold, tightly tracked, balanced across two or three lines, and sized fluidly — the hero statement is the largest text on the page at roughly three to six rem depending on viewport, section headlines sit near two-and-a-half to three rem on desktop, and the closing statement and footer wordmark go larger still. Body copy is small and dense by marketing-page standards: most interface text is fourteen pixels, captions and timestamps twelve, and the miniature mock-ups deliberately drop to seven-to-eleven-pixel labels so they read as real product detail at a glance. A mono face appears for code snippets, keyboard hints, file-like labels, the developer headline and tiny uppercase eyebrows with wide tracking. One oversized wordmark moment uses a heavy, rounded, almost inflated display treatment in all caps. Buttons are medium weight, sentence case, with a small arrow or chevron that nudges on hover.

Layout system: a centred column near seventy-two rem wide with generous side margins, sections separated by large vertical padding (roughly six rem), and a strict layering habit — ground, then a white window, then near-white wells inside it, then chips on top. Corners are rounded everywhere: small radius on chips and rows, medium on cards, large (around two rem) on the big product windows and closing panel. Hairline borders in translucent ink define every panel; shadows are soft, wide and low.

## §2 Header

A slim header sits at the top, transparent over the pale ground and gaining a frosted white wash and hairline once the page scrolls (the exact scroll threshold is not recorded). Left: a compact wordmark — a simple rounded-square mark with a loop glyph beside "Tandemloop" in bold sans. Centre-left or centre: four text links, Product, Resources, Pricing and Careers, in fourteen-pixel medium ink, with Product and Resources carrying a small chevron that suggests a menu. Right: a quiet "Log in" text link and a dark ink pill button "Sign up" with white text. On narrow screens the links collapse behind a menu button; the opened menu is a white sheet listing the same links plus log-in and sign-up actions. A "Skip to main content" link is the first focusable element.

## §3 Hero and the product window

The hero opens with a small centred announcement pill: a tiny thumbnail placeholder, the text "Watch the latest announcement" and a chevron, on a white chip with a hairline border and soft shadow. Below it the headline in two balanced lines: "An agent to do your work, and one workspace to run it" — set extra-bold, tightly tracked, centred, with the mascot peeking from behind one word if space allows. A two-line supporting paragraph follows in stone grey: "Tandemloop connects your mail, messages, calendar, customer records, documents and tasks, so the agent understands the context and can act on it." One primary blue pill button, "Request a demo", sits under the paragraph; there is no secondary button competing with it.

The rest of the viewport and well beyond is a single enormous product window: white, large-radius, hairline border, deep soft shadow, slightly wider than the text column. Inside, three columns. The left rail is a near-white sidebar: a workspace switcher row, then navigation rows with tiny icons — Agent, Records, Mail, Messaging, Profiles, Meetings, Projects, Custom apps, Automations — a "New" badge on one row, then Inbox and Messages groups, a Library section, pinned items with playful fictional titles ("Harbour CRM rebuild", "Founder notes — spring"), and recent chats ("Summarise the board deck", "Revenue dashboard"). The centre column is the agent home: a greeting headline "How can I help, Maya?", a large rounded prompt box with the placeholder "Ask or do anything", a model chip, attach and send buttons, and three suggested action chips beneath ("Draft a reply to Jonas", "Add a follow-up task for tomorrow", "Summarise unread investor mail"). Below, a "Threads" list of three agent updates, each with a bold one-line summary, a relative time and a stone-grey explanation of what the agent found and grouped. The right rail is a "Today" panel with Calendar, Tasks and People tabs, three timed meetings, and a short task list with checkboxes. Every row is real text at miniature size; avatars are coloured initial discs; the whole window is decorative but must look operable.

## §4 Customer proof strip

Directly under the hero window, a quiet centred line in stone grey: "Built, supported and used by people at leading start-ups, enterprises and investment funds", with the three audience words emphasised in ink. Beneath it a single row of six customer wordmarks, each a labelled placeholder box in muted grey, evenly spaced, no colour, no links. The row may drift slowly as a marquee on narrow screens; on desktop it is static and centred.

## §5 The assistant and its surfaces

A centred stage section. Eyebrow or small label first, then the headline across three lines: "Meet your most capable and intelligent assistant", extra-bold and balanced. Under it a row of surface chips — Web, Desktop, Phone, Team chat — each a white pill with a tiny placeholder icon, introduced by the words "Available via". Below, a wide white panel shows the same agent conversation continuing across two device frames side by side: a desktop window and a phone frame, both labelled placeholders with a few real text rows inside (a daily summary, three meetings, two drafted replies) so the continuity reads instantly.

## §6 Automations

Headline: "Tandemloop automates your repetitive work", with a supporting line: "Choose from ready-made automations that keep follow-ups, records, meetings and projects moving in the background." A tab row follows — Featured, Start-ups, Investors, Content, Mail and messaging — pill tabs on a mist-grey track, the active tab white with ink text. The tab panel is a shelf of automation cards: a "Create your own" card with a plus tile first, then a group labelled "Default automations" with the line "Tandemloop keeps things organised, updated and moving along out of the box", then four cards in a two-by-two grid: "Mail labelling and drafts" (automatically categorises new mail and drafts replies), "Updating records" (keeps people, companies, deals and tasks fresh), "Meeting transcripts and summaries" (turns calls into notes, decisions and owners) and "Enriching contacts" (adds dozens of data points as people enter your world). Each card is white, medium radius, with a small icon tile, bold title, two lines of stone text and a tiny live detail — a pulsing dot, a miniature row list or a thin progress bar.

## §7 Direct action, skills and plug-ins

Headline: "Tandemloop takes action when you ask", with four capability cards in a row (stacking two-by-two, then one column): "Does any task", "Finds anything", "Assists in meetings" and "Creates custom apps", each with an icon tile and one sentence. Beneath, a "Skills" panel: a heading, three small segmented controls (Auto, Tomorrow, This week) or schedule chips, and the line "Skills let Tandemloop instantly take actions for anything — mail, sales, content. Turn any repeatable workflow into a one-click skill." Show three skill rows with a play button, a name, a last-run time and a status dot. Then a "Plug-ins" shelf: the line "Plug-ins let you get started in one click" over a slowly drifting marquee row of cover cards (duplicated once for a seamless loop, pausing on hover), each a labelled placeholder cover with a bold title beneath — "Founder mode", "Sales essentials", "Content creator", "Launch week", "Investor essentials", "Idea simulator" — with the mascot logo tile repeated as the publisher mark. Cards lift slightly and their shadow deepens on hover; the row drifts continuously with soft edge fades, and must also be reachable by keyboard and by native scrolling when motion is reduced.

## §8 Memory and context

Headline: "Tandemloop knows you better than anyone else", supporting line: "It remembers everything from your work and conversations, and keeps notes so the context stays fresh." The visual is a cluster of overlapping note cards on the pale ground, each card white with a mono pseudo-code header line in stone grey (for example a record reference and a short vector-like list, written as fictional text), a bold card title and three short lines: Priorities, Work, Network, Memory, My company, Meetings and Preferences. The Memory card lists timestamped preference notes ("09:12 — prefers short prep briefs with relationship history"); the Work card lists counts of mail, meetings, tasks and documents; the Network card shows a small node-and-edge diagram drawn with dots and lines. Cards are slightly rotated or offset in a loose collage on desktop and stack neatly on mobile.

## §9 Native mail, messaging and the integrations wall

Two-part section. First, headline "Native mail and messaging" with the paragraph "Connect any number of mail accounts and popular messaging services to give Tandemloop deeper context, and communicate directly from inside the workspace." Beside or below it, a row of service tiles — generic labelled placeholders reading "Mail A", "Mail B", "Chat", "Social", "Team chat" — with small "Beta" and "Coming soon" badges on two of them. Second, headline "A thousand more integrations" with the line "Connect the tools you already use, so the agent can take action and find anything." Below, three marquee rows of small white tiles drift in alternating directions, each tile a labelled placeholder icon with a generic category name beneath: Calendar, Issue tracker, Notes, Code host, Video calls, Payments, Design, Sales suite, Support desk, Files, Drive, Tasks, Chat, Analytics, Forms, Scheduling. Rows are duplicated for a seamless loop, fade at both side edges into the ground, and pause on hover. Tiles brighten on hover; nothing here links anywhere real.

## §10 The everything-workspace tour

The longest section. An opening headline in two lines, "One workspace for all your work", then five module blocks in sequence, each with the same anatomy: a bold module title, a one-sentence promise, a short supporting sentence, a row of four feature chips with check marks, a "Learn more" text link with arrow, and a large white product panel showing that module at miniature scale. Alternate the panel side on desktop; stack title above panel on mobile. The five modules:

1. Records — "Contacts, companies and deals that update themselves after every mail and meeting." Chips: Auto-updated records, Enriched contacts, Relationship warmth, Network history. Panel: a profile for a fictional partner, "Alex Rivera, Northwind Ventures" replaced here by "Alex Rivera, Harbourline Capital", with a "Hot" badge, an activity timeline, an about summary, and a message thread with draft-reply buttons.
2. Mail and messaging — "A fast, beautiful inbox with agent triage, snippets and scheduling built in." Chips: Unified multi-inbox, Social messages, Auto-label and draft, Mail to task. Panel: a split inbox list beside an open thread with three suggested reply chips.
3. Meetings — "Calendar, meeting notes and agent-written summaries." Chips: Meeting prep, Transcripts and summaries, Auto-updated records, Live assistant. Panel: a meeting note titled "Board meeting prep" with Transcript and Notes tabs, key takeaways as bullets, action items with owners, and a follow-up draft ready to send.
4. Project management — "Tasks, boards and documents, connected to your contacts and conversations." Chips: Documents and tasks, Assignees and comments, Live collaboration, Auto-update. Panel: a three-column board — Planned, In progress, Done — with fictional task cards and assignee discs.
5. Custom apps — "Build small apps, tools and workflows from a prompt." Chips: Prompt to app, Live workspace data, Custom dashboards, API and agent protocol. Panel: a prompt bubble asking for a launch tracker, an agent reply describing fields, views and an automation, and the resulting miniature board.

Each panel is built from real rows and text at small sizes, with the mascot appearing once, carrying a box, beside the custom-apps panel. Panels rise on scroll; rows inside may highlight in sequence.

## §11 Customer quote

A single centred quote on the pale ground, large and balanced: "I used to spend half my day switching between mail, notes, the sales tool and the calendar. Now everything lives in one place and the agent keeps it organised. I actually have time to do my job." Attribution beneath: a coloured initial disc, "Jordan Ellis" and "Founder, Northbeam Health" in stone grey.

## §12 Context graph

Headline: "Powered by you and your team's personal context graph", supporting line: "A thousand integrations bring your data together into one connected workspace." Four feature cards in a row: "Integrations" (your tools, connected), "Structured data" (every mail, meeting and task organised with properties, tags and types), "Custom objects" (deals, candidates, investors, bugs — model anything), and "Interconnected" (people, companies, mail and tasks linked; search once, find everything). Above or behind the cards, a wide diagram panel: dots for people, companies, mail and tasks joined by hairline edges, with the mascot at the centre node.

## §13 Developer section

A dark panel section — charcoal ground, pale text — to mark the change of audience. A mono eyebrow, then the headline "Designed for agents and engineers" and the line "Extend and build apps and agents on top of Tandemloop with a suite of developer tools." A tab row of language and interface options written generically: Typed script, Script, REST API, Command line, Agent protocol. The panel below shows a short fictional code sample in mono with syntax colours described in words (soft blue keywords, warm amber strings, stone comments), a copy button, and a "Works with" row of generic agent-tool placeholder tiles. Two actions: a blue pill "Explore the developer kit" and a quiet "View docs" link. An oversized all-caps wordmark treatment — "TANDEMLOOP" over "BLOCKS" — in the heavy rounded display style may sit above the headline as a graphic moment, in pale outline or solid pale fill. Code text is fictional and must not name real libraries or services.

## §14 Scale, style, speed and security

Headline: "Built to scale with you", line: "Enterprise-grade infrastructure with the simplicity of a tool built for small teams." A bento grid of cards: Collaboration (real-time co-editing, shown as a document paragraph with two coloured caret flags and names), Style (theme preview cards — a dark coral theme, a light blue theme, an athletic theme — each a miniature window swatch), Speed (keyboard shortcuts listed as key caps beside actions), Security (a shield tile with "Independently tested. Encrypted in transit and at rest." and a certification badge placeholder), Mobile and browser (a phone frame showing a daily summary with meetings and tasks, beside the line "There wherever you need it — phone app, browser extension and team chat"), and Customisation (themes, fonts, palettes, corner radius and density controls shown as small sliders and swatches).

## §15 Walkthrough and free guide

Two shorter conversion blocks. First, a heading "How it works" with the line "Watch a two-minute walkthrough of Tandemloop in action" over a wide video placeholder panel: neutral fill, centred play button in a white circle, duration badge, and a caption. The play button scales slightly on hover; activating it may swap in a labelled placeholder message — it must not load external video. Second, a guide panel: headline "Try the skills and agents for free", line "Take the skills, agents and resources for fundraising, sales and beyond for a test drive in your favourite agent tool." A row of guide cards with placeholder covers — "Agentic fundraising", "Agentic sales", "Agentic content", "Agentic hiring" — one card expanded with "Thirty-nine skills, six agents and curated resources" and a blue "Get the free guide" button, plus the reassurance "Free download sent to your mail. No card required."

## §16 Closing statement and footer

The closing stage is a full-height centred panel: the statement in two lines, extra-bold and huge, "Organised, so you do not have to be." Beneath it one line, "One workspace for mail, records, meetings, tasks and agents", and a blue pill "Request a demo" beside a quiet "Sign up" link. The mascot stands at one side, waving. The footer below is pale with hairline top border: four link columns (Product, Resources, Company, Legal) with fictional links on `.example` routes, a small wordmark and one-line description, social placeholder tiles, and a bottom row with a copyright line for the fictional company and the year. Behind or above the footer columns, the word "TANDEMLOOP" is set at enormous size, cropped by the viewport edges, in pale ink at low opacity or as an outline — the last graphic gesture of the page.

## §8A Motion Table

All values below are measured — capture first, then the homepage stylesheets, then script literals. Anything not observed is marked "not recorded" and must not be presented as measured.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load and scroll into view | Headlines, paragraphs, cards, panel rows (the dominant reveal family, observed at both widths) | Fade and rise into place | 350 ms | ease-out; staggered delays of 0, 50, 100, 150 and 200 ms across siblings |
| Scroll into view | Larger panels and grouped blocks (second reveal family, both widths) | Fade and rise, slightly longer travel | 550 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94); staggered delays of 80, 130, 180, 230 and 280 ms |
| Load / scroll | Small chips, badges and minor rows | Quick fade or settle | 150 ms, and 80 ms for the smallest details | ease-out |
| Header navigation (desktop) | Product and Resources menu panels | Fade and scale slightly from the top edge on open; reverse on close | 200 ms | ease (recorded on the keyframes) |
| Accordion (phone width) | Expanding rows in the stacked sections | Height expands and collapses with overflow hidden | 200 ms | ease-out |
| Hover | Links, buttons, rows and tiles | Colour change; some rows also translate a few pixels | 150, 200 or 300 ms depending on element | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / state change | Expanding grid rows with fading content | Row height and opacity together | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Menu / panel transform (phone width) | Sliding panel | Transform settle | 600 ms | cubic-bezier(0.23, 1, 0.32, 1) |
| Continuous | Integration marquee rows (three rows, alternating direction) | Linear horizontal drift, duplicated content, seamless loop | 28,000 ms and 32,000 ms in one direction, 30,000 ms in the other | linear, infinite |
| Continuous | Plug-in cover marquee | Linear horizontal drift, duplicated content, seamless loop | 24,000 ms | linear, infinite |
| Auto-advance | Thin progress bar inside the rotating feature tabs | Scale from zero to full width, origin at the left edge | 7,000 ms | linear, once per cycle |
| Continuous | Live dots, typing caret, skeleton-like placeholder bars inside mock-ups | Opacity pulse to half strength at the midpoint | 2,000 ms | cubic-bezier(0.4, 0, 0.6, 1) at the midpoint keyframe, infinite |
| Continuous | Alert dot halo | Ring scales to twice size while fading out | 1,000 ms | cubic-bezier(0, 0, 0.2, 1), infinite |
| Continuous | Rotating mascot or badge graphic | Full turn, very slow; observed paused in the final desktop state | 10,000 ms | linear, infinite |
| Scroll / state | Diagram strokes, fills and one opacity treatment | Slow colour and opacity shift | 3,000 ms | ease-in-out |
| Script-defined (not separately observed) | Spring-based panel and layout transitions in the page scripts | Spring settle; recorded stiffness values include 250 and 400 with damping 25 and 35 | not recorded as a fixed duration | spring |
| Not observed | Hero mascot idle motion, headline word colour cycling, card tilt in three dimensions, opened phone-menu internal stagger, walkthrough play-button morph | — | not recorded | not recorded |

Loader and spinner rotations inside the mock-ups are product-detail artefacts, not page motion, and are excluded from this table. No consent or popup motion exists in this design.

## Responsive

Breakpoints follow the usual steps near forty, forty-eight, sixty-four, eighty and ninety-six rem, with hover-only treatments gated behind a hover-capable pointer. Desktop near fourteen-forty pixels wide shows the full three-column hero window, alternating module panels, four-across card rows and the bento grid. Tablet widths drop the hero window's right rail or fold it beneath the centre column, move module panels below their text, and halve card rows to two across. Phone widths near three-ninety pixels stack everything in one column: header links behind a menu button, hero headline at its fluid minimum, the product window reduced to sidebar-plus-centre or centre only with the sidebar as a top strip, tabs scrolling horizontally, the integration marquees still drifting in three rows, the plug-in marquee and guide cards as horizontal scrollers, and the giant footer wordmark still cropped by the edges. Miniature interface text stays miniature on mobile — it is texture, not reading matter — but real body copy never drops below a readable size, tap targets stay comfortable, and nothing scrolls sideways except the deliberate shelves. Honest limits: only the desktop and phone widths in the capture record were observed directly; intermediate widths, the exact point where each rail folds, and the opened mobile menu's internal motion are described from the layout system rather than measured, and are marked accordingly in §8A where relevant.

## What does not exist

- No consent banner or popup, age gate or newsletter modal, in any form.
- No pricing table, plan comparison or checkout on this page; pricing is a navigation destination only.
- No real customer logos, real product screenshots, real avatars or real company names anywhere; every such element is a labelled placeholder or fictional text.
- No external video embed, audio, autoplay media or sound of any kind.
- No dark-mode toggle for the page itself; dark appears only as theme-preview cards and the developer panel.
- No chat widget, support bubble or floating action button.
- No carousel with arrows or dots; horizontal movement is limited to native scrolling shelves and the proof marquee.
- No form that submits anywhere; demo, sign-up and guide actions are links or decorative fields on `.example` routes.

## Build

Build one self-contained page with semantic landmarks: header, main with one section per numbered block above, and footer. Use the palette and type character from §1 only, system font stacks, inline shapes for icons, avatars, the mascot and diagrams, and labelled placeholder boxes for every logo, cover and screenshot. Construct the miniature product windows from real nested rows, chips and text so they scale crisply. Implement the tab groups (automations, developer languages, today panel), the plug-in marquee, the guide shelf as a native horizontal scroller, the integration marquees, the pulsing live dots, hover lifts and the scroll-triggered rises using only the timings in §8A; where a value is not recorded, pick a quiet value in the same family. Keep all fictional links on `.example` routes, keep the page fully readable with scripts disabled, honour reduced-motion preferences, and make every interactive element keyboard reachable with a visible blue focus ring.

## Verify

Check the finished page against this specification: hero headline, demo button and three-column product window present and legible; proof strip, assistant surfaces, automations with working tabs, skills and plug-in shelf, memory collage, integrations wall, all five module blocks with chips and panels, quote, context graph, dark developer panel, bento grid, walkthrough placeholder, free-guide panel, closing statement and giant-worded footer all present in order. Confirm no real brand, logo, person, company or domain appears anywhere, every fictional link uses `.example`, no consent or modal element exists, colours stay inside the §1 palette with blue as the only accent, motion matches §8A with nothing invented presented as measured, reduced-motion and no-script states show complete content, and the layout holds at desktop and phone widths without sideways scrolling outside the deliberate shelves.
