---
title: Tandem Flywheel Studio
sourceUrl: https://www.simplyworks.agency/
siteType: Agency & Studio
author: tole
tags: agency, scroll-story, service-deck, work-wheel, lead-generation
---

# Tandem Flywheel Studio

## Role

You are a front-end developer building the single-page marketing homepage of Tandem Flywheel, a fictional small digital studio that sells websites, search visibility, content, automation, and brand identity to service businesses. Treat this specification as the complete brief. Every name, client, project, place, number, and line of copy below is invented for the build and must be used as written. All photography, film, screenshots, and logos are labelled placeholder boxes or simple drawn shapes; never load real media. The page is very long and theatrical: a fixed header with a full-screen menu, a cinematic opening sequence with a marquee, an oversized split wordmark and three numbered beats, a filterable rotating work wheel, the main sales hero, a five-card service deck dealt by scrolling, recent work, a five-stop process line, questions, an insights shelf, a rotating-word closing call to action, a logo wall footer, and a slide-up project-brief sheet.

## Goal

The site should feel like a warm printed workshop poster that learned to move. Cream paper grounds, near-black ink, one burnt-orange accent used with confidence, huge grotesque headlines with single italic serif words slipped inside them, small monospace index labels, pill buttons, asterisk-like rotor marks, grain, and generous rounded cards. Copy is plain-spoken and a little cheeky: short claims first, a concrete payoff second, numbers and counts used as decoration. Motion is the sales pitch. Things spin slowly, drift, bob, deal themselves into a deck, ride a process line, and settle with a soft spring; scroll reveals rise and fade over most of a second, while hovers answer in about a third of a second. Nothing is frantic, nothing blocks reading, and every animated element ends in a fully legible resting state. A visitor should understand the offer — marketing that compounds — within the first two screens, then keep scrolling because each section behaves like a small machine.

## Rules

- Build one self-contained homepage. Navigation links point to in-page anchors or to `https://tandem-flywheel.example/` placeholder paths; the only email shown is `hello@tandem-flywheel.example`.
- Use only the fictional copy, clients, and projects named in this specification. Do not invent extra sections, testimonials, pricing tables, team biographies, or awards.
- Every image, film, screenshot, and client logo is a labelled placeholder box with a short caption describing the intended artwork. No external images, no stock URLs, no embedded video files; animated scenes are drawn with CSS shapes, gradients, and text.
- Do not build a cookie or consent banner of any kind.
- Keep the header usable at all times: wordmark left, primary call-to-action pill and menu button right. The menu is a full-screen overlay, not a dropdown.
- Respect `prefers-reduced-motion`: stop loops, marquees, drifting clouds, and scroll-linked movement, and show every reveal in its final state immediately.
- Interactive controls are real buttons with visible focus states and `aria-expanded` / `aria-pressed` where they toggle. The work wheel, service deck, process line, and questions must all remain readable and operable without animation, by keyboard, and on touch.
- The project sheet is a front-end demonstration only: validate name and email, show an inline thank-you state, and never send data anywhere.
- Numbers, counts, and index labels are part of the design. Keep them visible and consistent: five services, five process stops, six questions, seven insight cards, eight wheel projects.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only. Paper cream `#f6f3ec` is the main ground; a slightly deeper cream `#efeadd` fills inset panels and placeholder art; warm off-white `#f3ede1` is text on dark and orange fields; ink `#161513` carries headlines, dark sections, and the footer; softened ink-brown `#4d483f` carries body copy and secondary labels; burnt orange `#d9481c` is the primary accent for buttons, active states, rules, and highlighted words; hotter orange `#e85526` is reserved for glows, pulses, hover fills, and small marks on dark grounds. Tints and shadows are these same colours at reduced opacity — do not introduce other hues. Dark chapters invert to ink with cream text and orange accents; the closing call to action and the project sheet sit on orange-adjacent cream panels with ink type.

Type has four voices. Display: a heavy, tight grotesque sans, uppercase or sentence case depending on the section, tracking slightly negative, line-height near 0.95, sized fluidly from about 40 px on phones to well over 100 px on desktop for the hero and closing lines. Serif accent: an elegant italic serif used for one or two words inside otherwise grotesque headlines, for the menu's small captions, and for pull-quotes; it always feels like a handwritten aside against the machinery. Body: the same grotesque at regular weight, 15–19 px, line-height around 1.5, in softened ink-brown. Labels: a monospace face, 11–14 px, uppercase, letter-spaced, used for indexes such as `( 01 )`, counts, week markers, and kickers. The wordmark is extra-bold grotesque, lowercase, with the second half of the name replaced by a spinning asterisk-like rotor glyph, so the name reads as two chunks with a small orange machine between them. Corners are soft: pills are fully round, cards use roughly 16–32 px radii, and the largest panels approach 72 px. Hairline rules in translucent ink separate rows; shadows are warm, diffuse, and shallow.

## §2 Fixed header and full-screen menu

A slim fixed header, about 88 px tall, transparent over the opening and gaining a cream blur as the page scrolls. Left: the split wordmark with its rotor glyph, linking to the top. Right: an orange pill button labelled "Start a project ✳" and a round burger button with two lines. Below the header edge, a thin scroll-progress cue may sit at the very top.

Activating the burger opens a full-screen ink overlay. Seven oversized menu rows, each with a mono index `( 01 )` to `( 07 )`, a huge grotesque label — Home, Work, Services, Studio, Insights, Contact, Start a project — and a small italic serif caption beside it ("hello again.", "the files.", "five spokes.", "the humans.", "fresh ones.", "say hello.", "let's go."). Rows are separated by hairlines and slide up in sequence. Under the rows, three quiet columns: Services (Web design, Search & local, Content, Automation, Brand), Products (Studio CMS, PageForge), and Where we work (two fictional studio towns, a client-portal link, the example email, and a fictional phone number). A small painted-placeholder artwork panel sits to one side on desktop. The close control is the same burger, now an ✕. Choosing a row closes the overlay and scrolls to that chapter; choosing Start a project closes it and opens the project sheet instead.

## §3 Opening sequence: marquee, split wordmark, three beats

The page opens as a staged scene rather than a conventional hero. A marquee band near the top repeats "TANDEM FLYWHEEL ✳ MARKETING THAT COMPOUNDS ✳" in grotesque capitals, travelling slowly and seamlessly, with a small "two towns" caption pinned above it. Below, the studio name appears enormous, one letter per cell, split around the rotor glyph; letters rise into place with a spring stagger on load. A drawn placeholder scene behind and around the type suggests a painted desk at dusk: window frame, skyline silhouettes, drifting cloud shapes, a glowing pin, and film grain over everything. A small robot mascot placeholder bobs gently in a corner with a speech cue.

Three numbered beats then advance as the visitor scrolls, each replacing the last in a pinned stage: "01 · The idea — Every launch starts as one *simple* idea."; "02 · The build — We turn it into a site that *works*."; "03 · The loop — Each launch sharpens the next. That's how it *compounds*." The italic serif word in each line is orange. A "Skip intro" pill and a "Scroll" cue with a dripping dot sit at the stage edges; skipping jumps straight to the sales hero in §5. On reduced motion, or if scripting fails, the three beats just stack as three readable statements.

## §4 The work wheel

Next, a section headed by a mono kicker "Selected work" and the headline "Turn the *wheel*." A row of filter pills — All, Airports & aviation (3), Healthcare (1), IT & cloud (2), Security services (1), Local & retail (0), Churches & nonprofits (0) — each showing its count; empty categories are visibly muted but still focusable. Below, eight fictional projects sit on a large rotating wheel or arc: cards arranged around a hub bearing the split wordmark, the active card upright and enlarged at the front, neighbours tilted away and dimmed. A counter reads "01 / 08", the active project's category and a one-line note appear beside the wheel, and "View project ↗" and "All work" links sit under it. Previous and next arrow buttons step the wheel one card at a time; choosing a filter re-deals only matching projects and resets the counter. Project names are invented and generic — for example a regional airport, a health foundation, a cloud-services firm, a security company, a manufacturer, a dancewear label, a community church, and an advisory partnership — each card a labelled placeholder screenshot with its name and sector. Dragging or swiping may turn the wheel, but buttons and keyboard arrows must always work; the exact drag physics are not recorded, so keep them simple and damped.

## §5 Sales hero

After the theatre, the pitch, in one tall cream chapter. A mono eyebrow reads "Websites · Search · Automation". The headline, huge grotesque with one italic serif word: "Marketing that keeps paying you *back*." Under it, one body sentence: "Websites, search and automation that bring in customers month after month, not just at launch." Two actions: a filled orange pill "Book a free strategy call →" opening the project sheet, and a quiet underlined "See the work" scrolling to §7. A trust row in mono small print: "Same-day reply · Two studio towns · Fixed quote after blueprint". A wide placeholder film plate beneath shows the painted desk scene again, wider and calmer, with a slow ken-burns drift and a caption chip. Headline words rise in staggered lines on entry; the plate scales from slightly inset to full width. This chapter must read perfectly as static poster if nothing moves.

## §6 Five-spoke service deck

Kicker "What we do", headline "Five disciplines. One *flywheel*.", and a lead paragraph: "Each one feeds the same funnel, so the work keeps adding to itself. Hire one, or let them compound." A hint reads "Scroll to deal the deck". Five large cards then stack in a pinned stage as the visitor scrolls, each new card sliding over the previous with a slight rotation and shadow, like a hand of cards being dealt. A side index lists 01–05 with service names and highlights the current card; a counter reads "Service 1 of 5" and a closing line under the deck reads "Five spokes, one wheel".

Each card has the same anatomy: index "01 / 05", service name, a "Best for" line naming the visitor's symptom, a two-line headline with an italic serif word, one supporting sentence, four deliverable chips, a painted-placeholder artwork panel, an "Explore … →" link, and a footer strip "Spoke 01 / 05". The five, with fictionalised copy in the same spirit: 01 Web design — best for "Your site looks fine but isn't bringing in leads." — "Sites that sell while you *sleep*." — chips: Design & art direction, Custom build, CMS included, Search foundations. 02 Search & local — "You're great at the work, but nobody can find you." — "Get found *first*." — Technical search, Local maps, Keyword strategy, Links & mentions. 03 Content — "Your calendar is full of posts and empty of leads." — "Sounds like you, *works* like us." — Content strategy, Insights writing, Email programs, Social presence. 04 Automation — "Your team repeats the same work every week." — "Ship with an unfair *advantage*." — Readiness audit, Workflow automation, Website chat & agents, Team enablement. 05 Branding — "You've outgrown the logo you started with." — "Look like the obvious *choice*." — Identity design, Brand strategy, Design system, Brand book. Each card's artwork panel is tinted differently using only the §1 palette at different strengths, with a large initial letter and ruled placeholder lines. On phones the deck becomes a simple vertical stack of the same five cards with the index as a horizontal strip.

## §7 Recent work

Kicker "Recent work", headline "Built, launched, *live*.", lead: "Two deep dives and two live launches. The rest are filed in the archive." and a "See all work →" link. Four large project panels in an alternating two-column rhythm: a labelled placeholder screenshot, a mono domain-style caption such as `harbourlight.example`, the fictional client name, a category tag ("Custom CMS build", "Brand & site", "Rebuild in place", "Launch teaser"), a one-sentence outcome, and a "Read the case study" or "Visit the site ↗" link. Panels reveal with a rising fade and their placeholder art drifts very slowly inside its frame. Hovering lifts the panel slightly and warms its shadow. The four clients are invented: a community hall, an advisory partnership, a manufacturer, and a dancewear label.

## §8 Process line: five stops

Kicker "The process", headline "One line, five *stops*.", lead: "Every project rides the same line. Keep scrolling and the train pulls into each station." A horizontal line with five station dots — Discover, Design, Build, Launch, Grow — fills with orange as the visitor scrolls through a pinned stage, a small train-like marker travelling along it. The active stop's card is shown large: index and week marker ("01 · WEEK 1", "02 · WEEKS 2–3", "03 · WEEKS 3–5", "04 · WEEK 6", "05 · ONGOING"), name, two sentences, and a "You get" deliverable line. Copy: Discover — learn the numbers before the pixels; you get a plain-English brief. Design — direction and page anatomy approved as clickable proofs. Build — fast, accessible, CMS-editable; change every word without calling. Launch — checklisted and measured; launch day is a starting line. Grow — search, content, and automation tuned on real data weekly. A "Scroll to ride ↓" hint sits under the line. Without scroll animation, the five stops render as a numbered vertical list with the line down the side.

## §9 Questions

Kicker "Questions", headline "Before you *ask*.", lead: "The ones we hear on almost every first call." plus a side note "Something else on your mind? Ask us directly — same-day reply." Six numbered accordion rows, hairline-separated, each with a plus that rotates to an ✕ when open; only one open at a time. Questions: What does a website cost? How long does a project take? Do we have to hire you for everything? Can we edit the site ourselves? Do we own the code? Can you redo the site we already have? Answers are two or three plain sentences each, in the same reassuring register: fixed quote after a blueprint week, most sites ship in three to six weeks, hire one spoke or let them compound, every build includes an editable CMS and a handoff session, the platform is yours with no page-builder subscription, and rebuilds keep existing search equity. The exact expand timing is not recorded; use the standard reveal timing in §8A.

## §10 Insights shelf

Kicker "Insights", headline "Fresh off the *shop floor*.", lead: "Playbooks, field notes and strong opinions — written to be used, not skimmed." and an "All insights →" link. Seven article cards in a staggered shelf: one featured wide card, then smaller cards. Each card has a tinted placeholder art panel with a large initial letter, a category chip (Search, Local, Industries, AI Search, Web Design), a "5 min read" mono label, a headline with one italic serif phrase, and a two-line excerpt ending in an ellipsis. Headlines are practical and specific in spirit: duplicate content myths, business-profile posts, winning the 2 a.m. call, brand mentions for AI search, trust signals for small businesses, mobile-first design for one thumb, and whether name-address-phone consistency still matters. Hovering raises the card and slides its "Read →" cue in. Cards link to `https://tandem-flywheel.example/` paths.

## §11 Closing call to action and footer

A tall closing chapter on cream with two slow marquee rows — the studio name repeated, then "start a project ✳" repeated — travelling in opposite directions. Kicker "Ready when you are". Headline: "Let's make your marketing" followed by a rotating italic serif word cycling through *compound.*, *convert.*, *pay off.*, *perform.* — one word visible at a time, flipping vertically. Lead: "Tell us what you're building. We reply the same day with a plan, not a pitch." Actions repeat the hero pair: "Book a free strategy call →" and "See the work", with the mono trust row beneath. The robot mascot placeholder returns here, larger, breathing gently with a soft shadow, a scanning light bar, and small "z z z" marks drifting up when idle.

The footer inverts to ink. Top: the split wordmark huge, beside the stacked line "Always *shipping* the growth." and an orange "✳ Start a project" pill. Link columns: Pages (Home, Work, Services, Studio, Insights, Contact), Case studies (two fictional clients), Services (the five spokes), Products (Studio CMS, PageForge, Request a quote). A logo-wall marquee of fictional client wordmarks in cream mono/grotesque travels slowly across the footer, duplicated for a seamless loop. Bottom row: "© 2026 Tandem Flywheel Studio. All rights reserved", "Areas we serve" with the two fictional towns, and Privacy / Terms / Cookies text links. A floating "Scroll" cue with a close ✕ may sit at the corner while the footer is in view.

## §12 Project sheet

"Start a project", "Book a free strategy call", and "Request a quote" all open the same sheet: a cream panel rising from the bottom edge over a dimmed page, with rounded top corners. Heading "Start a *project*.", lead "Tell us what we're building. We reply within one business day." Fields: Your name (required), Email (required), and a three-row textarea "What are we building?". A hidden honeypot field labelled "Leave this field empty" is present but invisible and untabbable. Submit is an orange pill "Send it ✳". A mono status line under the form reads "MASCOT — AWAITING YOUR BRIEF" and updates on submit to a thank-you message; invalid fields shake gently and show inline errors. Close via the ✕, the backdrop, or Escape, returning focus to the button that opened it. The sheet never navigates and never sends data.

## §8A Motion Table

Timings below are measured values, in milliseconds. Where a behaviour was not observed, it is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Rotor glyph in wordmark | Continuous rotation, infinite | 9000 ms | linear |
| Load | Marquee bands (opening, closing, logo wall) | Seamless horizontal travel, infinite; logo wall 26000 ms | 28000 ms | linear |
| Load | Film grain overlay | Stepped position jitter, infinite | 1200 ms | steps(6) |
| Load | Painted-scene clouds (5 shapes) | Very slow horizontal drift, infinite, staggered negative delays | 93400–171300 ms | linear |
| Load | Robot mascot | Gentle bob 1600 ms; breathing 3800 ms with matching shadow; scan bar 6000 ms; sleep marks 2400 ms | 1600–6000 ms | ease-in-out / linear |
| Load | Split wordmark letters | Rise and settle, staggered per letter | 700 ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Load | Header bar | Drops in after the wordmark | 550 ms, 720 ms delay | strong ease-out |
| Scroll into view | Headlines, cards, panels (general reveal) | Fade plus rise, paired opacity/transform | 900 ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Scroll into view | Service deck cards, wheel cards | Slide over previous card with spring settle | 1000–1100 ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Scroll into view | Large artwork panels | Slow transform drift inside frame | 1400 ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Scroll into view | Insight card art, chips, cues | Transform settle | 600 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Scroll into view | Small word/line swaps (closing rotator, beat words) | Vertical flip / fade | 420–560 ms | cubic-bezier(0.2, 0.7, 0.2, 1) / spring |
| Scroll | Process line fill and station dots | Orange fill advances; active dot pulses 1800 ms | scrubbed; pulse 1800 ms | linear |
| Scroll | Scroll cue dot | Drip loop down the cue stem | 1800 ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Scroll | Signature-style stroke in footer area | Stroke draws, then dot lands | 1300 ms (250 ms delay); dot 350 ms (1500 ms delay) | ease-in-out / spring |
| Hover | Links, menu rows, chips | Colour change | 300–500 ms | ease |
| Hover | Buttons, filter pills | Background fill change | 250–350 ms | ease |
| Hover | Cards and panels | Lift, shadow warm | 450–600 ms | cubic-bezier(0.2, 0.7, 0.2, 1) |
| Hover | Insight card cue, wheel arrows | Slide / nudge | 350 ms | ease |
| Click | Menu overlay open/close | Ink field sweeps in; rows stagger up | 520–760 ms | cubic-bezier(0.65, 0, 0.2, 1) |
| Click | Project sheet open/close | Panel rises from bottom / sinks back | 640 ms rise; 620 ms sink | cubic-bezier(0.7, 0, 0.2, 1) |
| Click | Filter pills, wheel step | Cards re-deal; counter updates | 450 ms | ease |
| Click | Question rows | Expand/collapse | not recorded | not recorded |
| Idle | Background shapes in dark chapters | Slow alternate drift, infinite | 26000 ms | ease-in-out |
| Any | Micro transform adjustments during scroll | Short corrective transitions | 120 ms | cubic-bezier(0.3, 0.7, 0.4, 1) |
| Submit | Form status line | Thank-you swap | not recorded | not recorded |
| Drag | Work wheel drag physics | — | not recorded | not recorded |

Reduced motion disables every loop, marquee, drift, and scrubbed effect above and shows final states immediately; hovers keep only their colour change.

## Responsive

Desktop is the full theatre: pinned opening stage, wheel with tilted neighbours, dealt service deck with side index, horizontal process line, two-column recent work, staggered insights shelf. Breakpoints cluster around 1180, 1024, 960, 900, 860, 820, 760, 700, 640, 600, and 380 px; treat 900 px as the main structural switch and 640 px as the phone tightening pass. Below 900 px: the header keeps wordmark, call-to-action, and burger but drops secondary text; the menu rows shrink and its three columns stack; the opening wordmark wraps to two lines and the painted scene uses a portrait crop; the wheel shows the active card centred with neighbours peeking at the edges and arrows below; the service deck un-pins into a vertical stack with a horizontal index strip; recent work becomes one column; the process line turns vertical with stops listed in order; questions and insights stack full-width; footer columns wrap two-up, then one-up under 480 px. Page padding is fluid, roughly 20 px on phones rising to 72 px on wide screens. Type scales fluidly with viewport width and never drops body copy below 15 px. Touch targets are at least 44 px. The project sheet becomes a near-full-height panel on phones with fields stacked and the submit pill full width. Nothing requires horizontal scrolling at 390 px, and the marquee, grain, and rotor keep their timing at every size.

## What does not exist

No cookie or consent banner. No real photography, film, screenshots, or client logos — placeholders only. No testimonials, star ratings, pricing table, team grid, office map, chat widget, newsletter signup, search box, language switcher, dark-mode toggle, or account login beyond a single text link in the menu. No blog index beyond the seven insight cards, no individual article pages, and no working form backend. No second page is built: every link is an anchor or an example placeholder. Nothing autoplays sound, and no element traps the visitor — the intro can be skipped, the menu and sheet close with Escape, and every pinned sequence has a static stacked equivalent.

## Build

Build as one page with semantic landmarks: header, nav overlay, main with one section per chapter (§3–§11), footer, and a dialog-style sheet. Use CSS custom properties for the seven palette values, the four type voices, fluid padding, and the three corner radii. Implement reveals with an intersection observer adding a visible class; implement the opening beats, service deck, and process line as scroll-progress stages with a stacked fallback when scripting or motion is unavailable. The wheel is a stateful component: an array of eight projects, an active index, and a category filter; arrows, pills, and keyboard update it. The closing word rotator cycles four words on a timer and pauses when off-screen or when reduced motion is preferred. Marquees duplicate their content once for a seamless loop and pause on hover. The mascot, clouds, grain, skyline, and artwork panels are pure CSS shapes and gradients inside labelled placeholder figures with captions. Keep all copy exactly as specified, keep counts consistent, and make sure the page is complete and readable with scripting disabled.

## Verify

Check at 1440×900 and 390×844. Header stays fixed and legible over cream and ink chapters; menu opens full-screen with seven indexed rows and closes by burger, row choice, and Escape. Opening marquee travels seamlessly, letters settle, three beats advance and can be skipped. Wheel filters show correct counts, stepping updates the counter and active card, and empty categories do not break the layout. Hero headline, both actions, and trust row are readable with motion disabled. Service deck deals five cards in order with the side index tracking, and stacks cleanly on phone. Recent work shows four panels; process line fills through five stops; six questions accordion one at a time; seven insight cards render with chips and read times. Closing rotator cycles four words; footer logo wall loops; project sheet opens from every call to action, validates, thanks inline, and returns focus on close. Confirm no consent banner exists, no external media loads, every link is an anchor or example placeholder, reduced-motion shows final states, and keyboard-only navigation reaches every control in a sensible order.
