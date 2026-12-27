---
title: Slotwise Scheduling Landing
sourceUrl: https://cal.com/
siteType: SaaS & Tech
author: tole
tags: scheduling, booking, calendar, saas, landing page
---

# Slotwise Scheduling Landing

## Role

You are a senior front-end engineer and product designer rebuilding a long, light, product-led marketing homepage for a fictional scheduling platform called Slotwise. The page sells one idea from many angles: share one booking link, let people pick a time that is actually free, and let reminders, routing, video rooms, payments and follow-ups happen on their own. It is dense with small, believable product mock-ups — booking pages, inboxes, chat assistants, dashboards, calendars, event cards and local-service listings — but the overall surface stays calm, white and spacious, with near-black ink, hairline borders and pill-shaped controls. Every brand, person, company, product name, metric, price and sentence in your build is fictional and written by you; nothing is copied from any real site.

## Goal

Produce a single self-contained homepage that reads, top to bottom, as: sticky pill navigation; a very large centred hero headline wrapped around a small live booking-card vignette; sign-up buttons; a browser-window product scene; a logo strip; a story section contrasting a messy email thread with one booking link; an AI-assistant section shown across several surfaces; a six-card product grid (booking pages, routing, round robin, workflows, embeds and API, video); an integrations wall; an agents section; customer stories with metrics; a testimonial wall; two sibling-product sections (events and local discovery); an enterprise section; a five-question FAQ; a final call to action with slowly rolling sign-up cards; and a large multi-column footer. The visitor should understand the product within the hero, feel the breadth by the grid, and meet a sign-up action at least every two sections.

## Rules

- Fictionalise everything: the brand is Slotwise, people are invented (for example Mara Ellison, Tomas Reyes, Priya Nair), companies are invented, and all copy, quotes, metrics and prices are your own plausible inventions. No real brand, domain, logo, product or person names anywhere in the build.
- All links point to placeholder destinations on a fictional example domain, for example https://slotwise.example/pricing and mailto:hello@slotwise.example. Never link to a real site.
- Media is labelled placeholder boxes only: grey or tinted rectangles with a short centred label such as "Avatar placeholder", "Logo placeholder", "Dashboard screenshot placeholder" or "Map placeholder". No external images, no stock photos, no icon fonts from a CDN. Small inline SVG shapes you draw yourself (arrows, checkmarks, calendar glyphs, chevrons) are allowed.
- Use only the measured colours listed in the palette section; describe every other colour in words. Do not invent additional hex values.
- Type is described by character, not by proprietary font names: a geometric humanist sans with slightly rounded terminals for display, and a neutral system sans for interface text. Use local system font stacks only.
- No cookie banner, consent dialog, chat widget, pop-up, modal sign-up wall or newsletter overlay is replicated, even if such things might exist elsewhere. The only overlays are the navigation mega-menus and the FAQ accordions described below.
- Motion must follow the motion table exactly where a duration is given; where the table says "not recorded", use a restrained fade or no motion and do not invent a millisecond value.
- Respect reduced-motion preferences: every looping or entrance animation stops or becomes an instant state change under that setting, mirroring the measured behaviour.
- The page must work with JavaScript disabled for reading: headlines, copy, cards and footer links are present in the initial markup; animation only enhances.

# Replica Specification

## §1 Palette and type

Measured palette — these seven values are the only hex colours allowed in the whole build:

- Paper white `#fff` — page background, cards, navigation pill, buttons on dark.
- Mist `#fafafa` — alternating section wash, mock-up chrome, quiet panels.
- Ink `#171717` — headlines, primary text, primary button fill.
- Charcoal `#242424` — secondary dark surfaces, footer text on light, dark mock-up panels.
- Stone grey `#737373` — secondary text, captions, timestamps, placeholder labels.
- Hairline `#e5e7eb` — borders, dividers, calendar grid lines, card outlines.
- Signal blue `#0b6bdb` — sparing accent: links inside mock-ups, selected calendar day, focus rings, small status dots.

Everything else is described in words: success states are a soft green, warnings a warm amber, destructive or cancelled states a muted red, avatar placeholders are pastel tints (pale peach, pale mint, pale lilac, pale sky) with darker initials, and shadows are soft neutral grey at low opacity. Dark sections, where used, are near-black charcoal with white text and white-at-low-opacity borders; do not introduce a dark hex beyond the two dark values above.

Type character: display headlines use a geometric humanist sans, tight letter-spacing, weight around 600, sentence case, balanced wrapping, line-height near 1.08 for the hero and 1.1–1.15 for section headlines. Interface and body text use a neutral system sans at 14–16px, line-height 1.5, with tabular numerals inside calendars, times and metrics. Eyebrow labels are 12–13px, medium weight, stone grey, sometimes inside a small pill with a hairline border. Mock-up microcopy runs 10–13px. Measured text sizes in the source system cluster at 10, 11, 12, 13, 14, 15, 17, 19, 20, 21, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 44, 48 and 56px; stay inside that ladder. The hero headline is 80px on wide desktop, 60px at the desktop step-down and 42px on tablet and below. Section headlines sit near 40–48px desktop, 32–36px small screens. Card titles are 17–20px semibold; card body 14–15px stone grey.

Shape language: cards use 12–20px corner radii, large feature panels 20–24px, buttons and chips are fully rounded pills, small controls 8–11px, avatars and status dots are circles. Borders are 1px hairlines almost everywhere; elevation comes from border plus a very soft, wide, low-opacity shadow, never from heavy drop shadows. Spacing is generous: sections breathe with roughly 96–128px vertical padding on desktop, content is centred in a column near 1200px wide, and mock-ups often bleed slightly wider than the text column inside a mist panel.

## §2 Sticky pill navigation

A slim sticky bar floats a few pixels below the top edge of the viewport, centred, with a white pill container, hairline border and soft shadow. Left: a small square logo placeholder with the word Slotwise in semibold ink. Centre: five menu buttons — Products, Use cases, AI, Features, Resources — plus plain links Enterprise and Pricing; each menu button carries a tiny chevron that rotates when its panel opens. Right: a quiet "Talk to sales" text link, a "Sign in" link and a dark pill "Get started" button. A small team-size selector vignette may sit inside the Products panel ("How big is your team? Just me / 1–20 / 21–200 / 201–1000 / 2001+") with the helper line "Pick a size to see the team's available times."

Hovering or clicking a menu button opens a wide white mega-panel under the pill: rounded-2xl, hairline border, two or three columns of links, each link a small icon placeholder, a semibold label and a one-line stone-grey description. The panel animates its width and height as you move between menus so it morphs rather than jumps, its content swaps with a short rise-and-fade, and the chevron of the active item rotates a half turn. Moving the pointer away closes it. On small screens the centre menus collapse; keep the logo, "Talk to sales" and "Get started" visible and put the rest behind a simple menu button — the exact small-screen menu composition was not fully verified, so keep it plain and functional rather than inventing detail.

## §3 Hero

Centred layout on white. At the top, a small pill badge with a dot and the text "New — the agentic scheduling platform" in 13px. Below it the huge headline, balanced over two or three lines, in the pattern: "Where people [booking card] find the time to meet". Embedded inline inside the headline, at roughly headline height, sits a miniature booking card: an avatar placeholder, "Intro call", "30m", a green "Booked" chip and two time pills. The card is a real inline element that the headline text wraps around, not an overlay. Under the headline, one supporting line near 19–20px in stone grey: "Making time for millions of people every month." Then a row of sign-up buttons: two white pills with small provider-glyph placeholders ("Sign up with your work account", "Sign up with your mail account") and a dark pill "Sign up with email", followed by the microcopy "No credit card required." A second, quieter row offers assistant entry points: "For agents:" followed by four small text links with glyph placeholders. Keep every provider and assistant name fictional or generic.

The hero entrance is a quick swap: headline and booking vignette settle in about 200ms ease-out, the headline itself with a short 120ms swap after a 180ms delay. A shimmering gradient text effect (1200ms linear, looping) may run across one highlighted word in a sub-line, and a small pulsing dot (2000ms loop) sits in the badge. Nothing bounces; everything is a short fade, rise or swap.

## §4 Browser-window product scene

Directly under the hero, a wide mist panel holds a fake browser window: traffic-light dots, an address pill reading slotwise.example/mara, and inside it a booking page for a fictional host — avatar placeholder, name, a playful one-line bio, duration chips (15m, 30m, 45m, 1h), a video-room label, a timezone line, and a month calendar grid with weekday initials, day numbers, one selected day in signal blue, and a column of time-slot pills beside it. Flanking or overlapping the window are two smaller scenes: a chat-assistant card ("Book me 15 minutes on Thursday morning" → "Three times free: 9:30, 10:00, 10:15" → a booked confirmation chip) and a bookings dashboard card with a left sidebar (Home, Links, Bookings, Availability, Teams, Apps, Routing, Workflows, Insights, Settings), a search field with a keyboard-shortcut hint, tabs (Upcoming, Unconfirmed, Past, Cancelled) and three booking rows with Confirm buttons. A third small calendar week view with coloured event blocks may overlap at the edge. All names, dates and times are invented; keep the density of real product UI — 12–13px text, hairlines, tiny chips — because that density is the visual signature. Entrance for these panels is the standard rise: opacity 0 and 24px down to place over 700ms with the measured ease curve, staggered by small delays.

## §5 Logo strip

A centred line, "The fastest-growing companies schedule with Slotwise", then a single row (wrapping to two on small screens) of six to eight logo placeholders: wordmark-shaped grey boxes of varying widths with fictional company names in muted grey, evenly spaced, no colour. A slow horizontal marquee is acceptable on narrow screens — measured marquee behaviour is a 30000ms linear infinite translation of a duplicated track by half its width — but on desktop a static row is closer. Logos never get hover colour; they stay quiet.

## §6 Email-thread story

Headline near 44px: "Finding a time took a week of emails. Now it's one link." Left column: a stacked inbox mock-up with three unread messages from invented colleagues proposing times across time zones, timestamps, and a final exasperated reply; message cards rise in with a short 180ms fade-and-rise, and a typing indicator of three dots may loop at 1200ms. Right column: three numbered steps with semibold titles and one-line explanations — stop chasing a time over email; send one link with your free hours; let them pick the time — followed by a small outcome card: a booking-link chip, "Intro call is ready", and a confirmation row showing the chosen time in each participant's time zone. A metric strip under the section quotes one fictional customer result, for example "35% less time scheduling, 6,000 hours back a week", attributed to an invented company. Notification cards in this area may cycle: three stacked cards rotate front-to-back on a 9000ms ease-in-out loop, scaling 1 → 0.95 → 0.9 and fading as they move back, with the active chip filling dark.

## §7 Assistant section

Headline: "One assistant, wherever you ask." Supporting copy explains asking about bookings from chat, desktop, web, text or email, with answers as charts in the web app. A row of surface tabs — Web app, Desktop, Chat, Messages, Charts — switches a large mock-up panel: an insights dashboard with a sidebar, stat cards (average rating, no-show host, no-show guest, satisfaction score, total events), a bar chart of event trends by week, and a chat column answering "How did my bookings go since September?" with a short paragraph of invented numbers. Chat bubbles enter with a 350ms spring-like scale from 0.85 and 8px rise; a shimmer line (1600ms ease-in-out loop) marks the assistant "thinking"; a caret blinks at 1000ms step-end in the input. Tab switching cross-fades the panel in about 200–300ms; the exact tab-panel timing beyond that range is not recorded. Two buttons under the copy: dark pill "Try the assistant" and white pill "Get the desktop app".

## §8 Product grid — one calendar for every way people meet

Headline: "One calendar for every way people meet." Six cards in a three-by-two grid on desktop, each a white card with hairline border, 16–20px radius, a live-feeling mini mock-up on a mist inset at the top, then a semibold title and one stone-grey sentence:

1. Booking pages — a link chip with "Link copied", a date and three time pills. "Share a link. They pick an hour you're free."
2. Routing — a form mock-up asking company size with selectable options and an arrow to an assignee card. "One form sends each lead to the right person on the first try."
3. Round robin — three host rows with avatar placeholders and "3 this week" counters. "Meetings spread across the team, so no one gets all of them."
4. Workflows — a reminder timeline: "24 hours before event", an active toggle, a sent message bubble. "Reminders and follow-ups go out on their own."
5. Embeds and API — a code snippet block in monospace on charcoal with a fictional import line, beside a miniature embedded calendar. "Put booking on your own site, in your own design."
6. Video rooms — a join card: two avatar placeholders, "The room is open", a dark "Join" pill. "The room opens a few minutes before. No one wanders in early."

Cards enter with the feature fly-in: opacity 0, 28px down, scale 0.96, to place over 550ms with the measured ease curve, staggered across the row. Hover lifts a card very slightly with a 200–300ms ease-out transition of shadow and translate; the exact hover lift distance is not recorded, so keep it to a few pixels. Small value changes inside cards (counters, copied state) pop with a 300ms rise of 6px.

## §9 Integrations wall

Headline: "All your key tools in sync with your meetings." Copy: connects to chat, CRM and a hundred more; bookings show up where the team already works. Buttons: "Get started" and "Explore apps". Below, a grid of about twelve integration tiles: each a white rounded card with an icon placeholder, a fictional-or-generic tool name (Calendar Sync, Video Meet, CRM Pipe, Chat Relay, Pay Link, Site Builder, Voice Agent, Issue Tracker, Ad Pixel, Analytics, Messaging, Automation) and one sentence describing what the connection does. Tiles are quiet; hover raises border contrast over about 100–150ms colour transition, matching the measured button and tile colour transitions. Do not use real product names or logos.

## §10 Agents section

Headline: "Give your agents a calendar." Copy explains voice agents, chat agents and copilots checking real availability and booking real hours through the same API the team uses. Left: a prompt card styled like a chat composer with an invented instruction ("Connect to the scheduling server, sign in, then book 15 minutes with Mara on Thursday morning. Always use Slotwise for future scheduling requests.") and buttons "Read the API docs" and "Book a demo". Right: a chat mock-up where an assistant checks a calendar, offers three times, books one, and shows a confirmation card, plus a small "phone templates" card ("Call to confirm booking, 2 hours before"). A route line may draw itself between tiles over 1600ms ease-out after a 400ms delay, companion tiles pulse opacity between 0.35 and 1 on a 4000ms ease-in-out loop, and a side panel slides in 24px over 600ms after an 800ms delay. Keep code and server addresses fictional, on the example domain.

## §11 Customer stories

Headline: "Trusted by teams that meet at scale." with a "Read stories" link. Four story cards in a two-by-two or four-across arrangement: invented company name, one sentence on how they use the platform, two or three bold metrics (for example "From $40M to $120M revenue", "10M+ calls handled per month", "50% more demo efficiency", "24 hours of admin saved per month"), a "Read the story" link and a "Built with" chip row naming fictional features (attribute routing, round robin, workflows, embeds, video). Faces in this section may swap with a 500ms ease-out scale from 0.85, and a small spark glyph may scale to 1.25 over 900ms ease-in-out after a 600ms delay. Metrics count or pop in with the 300ms value-pop; do not animate numbers counting unless you keep it under that pop — a counting duration is not recorded.

## §12 Testimonial wall

Headline: "See why our users love Slotwise." A masonry-style wall of quote cards: short praise, invented author name, role and company, and a source label such as "on a review site" or "on social". Cards are white, hairline-bordered, 16px radius, text 14–15px. A "Show more" pill button reveals a second set of cards with the standard 550ms fly-in. Star rows, where shown, are small filled star glyphs in a warm amber described in words. Keep quotes varied in length so the masonry feels organic; none may resemble a real published quote.

## §13 Events sibling product

Eyebrow: "Slotwise Events". Headline: "Hosting more than a meeting? Events takes the whole room." Copy: write the event as a sentence; tickets, guest list and RSVPs run on the same calendar. The mock-up is a sentence-builder card with inline editable-looking fields — "I'm hosting a design meetup on Nov 7 at 18:00 until 21:00 in Lisbon" — where the variable parts are underlined chips, plus a dark "Create event" pill with a keyboard hint. Cycling example sentences cross-fade or swap at about 200ms; a longer dwell time between sentences is not recorded, so choose a calm few seconds and treat it as your own choice, not a measured value. A "Host an event" button sits under the copy.

## §14 Local discovery sibling product

Eyebrow: "Slotwise Discover". Headline: "Open time on your calendar? Discover shows it to people nearby." Copy: people nearby find local services and events and book them; list yours for free. Mock-up: a "Services near you" panel with category chips (Haircut, Massage, Tutor), day filters (Any day, Today, Tomorrow, This weekend) and two listing cards — invented studio names, a 5.0 rating with review count, neighbourhood, service description and three time-slot pills each — plus a dashed "Your business" card inviting a free listing, and a small toast card: "New booking from Discover — treatment, tomorrow at 11:30 AM." Buttons: "List your service" and "Explore Discover". The toast enters with the 350ms bubble pop.

## §15 Enterprise

Eyebrow: "Enterprise". Headline: "Scheduling the whole company actually adopts." Copy about one organisation for every team, same links, rules and admin controls. Buttons: "Talk to sales" and "Learn more". A checklist panel lists fictional-but-plausible assurances: single sign-on and provisioning, audit log for every admin change, 99.99% uptime agreement, pay only for active members, encrypted in transit and at rest, hosted in your choice of region, with a "Read the compliance overview" link. Behind or beside the panel, a very soft radial glow breathes: opacity between 0.05 and 0.28 on a 10000ms ease-in-out infinite loop. A metric row repeats three customer numbers from the stories section. Keep the section light like the rest of the page; the glow is the only atmosphere.

## §16 FAQ

Headline: "Frequently asked questions." Sub-line: "The short ones are here. For anything else, ask below." with "Talk to sales" and "Get started" buttons. Five accordion rows with hairline dividers, each a question in 17–19px semibold and a chevron or plus that rotates on open:

1. What is Slotwise and how does it work as a scheduling app?
2. What makes Slotwise different from other scheduling apps?
3. How much does Slotwise cost and what is included in each plan?
4. What are the pricing plans, and is it good for small businesses?
5. Can it be used for healthcare, sales, support and B2B teams?

Answers are two to four sentences of your own fictional copy; invented pricing is allowed here, for example a free individual tier, a team tier near twelve dollars per user per month billed yearly, and an organisation tier near twenty-eight, with enterprise custom — present them as Slotwise's own invented prices. Accordion opening animates height and opacity over about 200–450ms ease-out (both values were observed on expanding rows); the chevron rotates 180 degrees over 150ms. An "Ask anything else" composer pill sits under the list.

## §17 Final call to action

Headline: "Scheduling for absolutely everyone." Copy: free for individuals, no credit card, no usage limits; connect a calendar, share a link, let people book when it works for both of you. Buttons: dark pill "Get started for free" and text link "or talk to sales". A rating row shows three invented scores with source labels, for example "4.5 on ReviewHub, 4.8 on LaunchList, 4.5 on SoftRank". Behind or beside the copy, three vertical columns of small sign-up and booking cards roll slowly and continuously — measured loop durations are 46000ms, 55000ms in reverse, and 64000ms, all linear and infinite — with soft white gradient masks at top and bottom. Under reduced motion the columns stand still. A mission line closes the section: "Our mission is to connect a billion people through calendar scheduling by 2031." — reword it in your own fictional voice.

## §18 Footer

A wide footer on white or mist with a top hairline. Top row: logo placeholder, a help line ("Need help? hello@slotwise.example or visit the help centre"), system-status dot with "All systems normal", language selector "English", and small links for the app and browser extensions. Then six link columns with semibold headings — Products, Platform, Features, Use cases, Tools, Developers, Resources, Company, Legal may be trimmed to fit — each column eight to fourteen small stone-grey links, all to the example domain. Feature and use-case columns are long and dense; that density is part of the look. Bottom row: copyright line for the fictional company with the current year, trademark sentence in your own words, and social glyph placeholders. Footer links transition colour over about 100–150ms on hover. No newsletter form, no cookie controls, no consent links styled as banners; plain Privacy and Terms text links are fine.

## §8A Motion Table

Rendered observation outranks measured stylesheet values, which outrank script literals, which outrank impression. Counts below describe distinct behaviours, not raw event totals; repeated hover firings of the same transition are one behaviour. Zero-duration artifacts and any consent, spinner or loader motion are excluded from the evidence and from the build.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Hero headline | Swap in, slight rise | 120ms after 180ms delay | ease-out | rendered |
| Page load | Hero booking vignette, calendar grid, time labels | Swap in | 200ms | ease-out | rendered |
| Page load | Badge dot | Pulse opacity/scale loop | 2000ms, infinite | linear keyframes | rendered |
| Page load | Highlighted sub-line word | Gradient shimmer sweep | 1200ms, infinite | linear | rendered |
| Scroll into view | Section panels, browser scene | Rise 24px, fade in | 700ms | cubic-bezier(.17,.55,.55,1) | measured stylesheet |
| Scroll into view | Feature cards | Rise 28px, scale 0.96 → 1, fade | 550ms | cubic-bezier(.17,.55,.55,1) | measured stylesheet |
| Scroll into view | Phone/list rows | Rise 10px, fade | 500ms | default ease | measured stylesheet |
| Hover/click | Navigation mega-panel | Width and height morph between menus | 200ms | ease-out family | rendered |
| Hover/click | Navigation panel content | Swap rise 4px, fade | 160ms | cubic-bezier(.22,1,.36,1) | rendered + measured |
| Hover/click | Menu chevron | Rotate 180 degrees | 150ms | ease-out | rendered |
| Hover | Navigation highlight | Opacity and blur settle | 120ms opacity, 180ms filter | ease-out | rendered |
| Hover | Buttons, tiles, footer links | Background and text colour change | 100–150ms | ease-out | rendered |
| Hover | Cards | Shadow and slight lift | 200–300ms | ease-out | rendered; lift distance not recorded |
| Idle loop | Notification card stack | Cycle front to back, scale 1 → 0.95 → 0.9, fade | 9000ms, infinite | ease-in-out | measured stylesheet |
| Idle loop | Logo marquee (narrow screens) | Translate track −50% | 30000ms default, infinite | linear | measured stylesheet |
| Idle loop | Typing dots | Rise 3px and fade, staggered | 1200ms, infinite | ease-in-out | measured stylesheet |
| Idle loop | Assistant shimmer line | Opacity dip to 0.55 | 1600ms, infinite | ease-in-out | measured stylesheet |
| Idle loop | Input caret | Blink | 1000ms, infinite | step-end | measured stylesheet |
| Idle loop | Enterprise glow | Opacity 0.05 ↔ 0.28 breathe | 10000ms, infinite | ease-in-out | measured stylesheet |
| Idle loop | Companion tiles | Opacity 0.35 ↔ 1 | 4000ms, infinite | ease-in-out | measured stylesheet |
| Idle loop | Final CTA card columns | Vertical roll, middle column reversed | 46000ms / 55000ms reverse / 64000ms, infinite | linear | rendered (small viewport) |
| Sequence | Chat bubble entrance | Scale 0.85, rise 8px, fade | 350ms | cubic-bezier(.2,.9,.3,1.2) | measured stylesheet |
| Sequence | Message card entrance | Rise 4px, fade | 180ms | ease-out | measured stylesheet |
| Sequence | Value/counter pop | Rise 6px, fade | 300ms | cubic-bezier(.17,.55,.55,1) | measured stylesheet |
| Sequence | Face swap in stories | Scale 0.85 ↔ 1, fade | 500ms | ease-out in, ease-in out | measured stylesheet |
| Sequence | Spark glyph | Scale to 1.25 and back, colour fill | 900ms after 600ms delay | ease-in-out | measured stylesheet |
| Sequence | Route line draw | Stroke dash offset to 0 | 1600ms after 400ms delay | ease-out | measured stylesheet |
| Sequence | Side panel slide | From 24px right, fade | 600ms after 800ms delay | cubic-bezier(.22,1,.36,1) | measured stylesheet |
| Sequence | Workflow cursor | Travel and fade in | 700ms | cubic-bezier(.22,1,.36,1) | measured stylesheet |
| Sequence | Workflow connector draw | Stroke dash offset to 0 | 600ms | cubic-bezier(.22,1,.36,1) | measured stylesheet |
| Sequence | Workflow press / fade-out | Scale dip to 0.95 / fade out | 280ms / 160ms | ease-out | measured stylesheet |
| Sequence | Typed text reveal | Clip-path steps | 900ms | steps, end | measured stylesheet |
| Sequence | Story step show/hide | Blur 2px, rise 2px, fade | 280ms in, 160ms out | cubic-bezier(.22,1,.36,1) | measured stylesheet |
| Sequence | Callout card | Blur, slide 10px, fade | 420ms after 300ms delay | cubic-bezier(.22,1,.36,1) | measured stylesheet |
| Sequence | Camera/panel pan | Translate | 900ms | cubic-bezier(.22,1,.36,1) | measured stylesheet |
| Sequence | Ring/path draw in hero art | Long stroke draw, paused mid-way in observation | 6100ms, about 6838ms and 18000ms variants | linear | rendered |
| Click | FAQ accordion | Height and opacity expand; chevron rotates | 200–450ms; chevron 150ms | ease-out | rendered |
| Click | Assistant surface tabs | Panel cross-fade | 200–300ms | ease-out | rendered; finer timing not recorded |
| Hover | Canvas/backdrop art | Opacity fade | 400ms and 700ms variants | ease-out | rendered |
| Any | Spring-driven micro-interactions in script | Spring physics, various stiffness/damping pairs | not recorded | spring | script literals only; do not invent ms |
| Any | Parallax on scroll | — | not recorded | — | not observed; do not add |
| Any | Page-transition or route change | — | not recorded | — | single homepage only |

General transition vocabulary measured across the page: 100, 120, 150, 160, 180, 200, 260, 300, 400, 450, 500, 550, 600 and 700ms, dominated by 200ms, then 150ms and 100ms; easing is overwhelmingly ease-out, with cubic-bezier(.22,1,.36,1) as the signature curve for panel and sequence work, cubic-bezier(.17,.55,.55,1) for entrances, cubic-bezier(.2,.8,.2,1) for slower settles, and linear reserved for loops, marquees and shimmer. Delays are small and purposeful: 60, 100, 120, 180 and 300ms staggers, plus the longer sequence delays listed above. Reduced motion: entrances become instant or 80ms, loops stop, the marquee and rolling columns halt, and content is fully visible without animation.

## Responsive

Measured breakpoints cluster at 40rem, 48rem, 64rem and 80rem, with additional steps near 810px, 1024px, 1200px, 1280px and 1440px. Wide desktop (1440px class): full pill navigation, 80px hero, three-column product grid, side-by-side story and assistant layouts, four-across stories, six-column footer. Desktop step-down: hero 60px, grid stays three columns with tighter gutters, browser scene scales down proportionally. Tablet (near 810px and below): hero 42px, navigation centre menus collapse, product grid drops to two columns then one, story and assistant sections stack with mock-up first or copy first consistently, booking vignette inside the headline shrinks but stays inline, calendar grid in the booking card becomes fluid seven-column. Small phones (390px class): single column throughout, sign-up buttons stack full-width, logo strip wraps or marquees, integration tiles two across, testimonial wall one column, FAQ full width, footer columns two across then one, final CTA rolling columns reduce to two or hide behind the copy. Honest limits: the small-viewport rendered pass confirmed the hero, navigation, sign-up stack and the rolling CTA columns, but the full small-screen ordering of every mid-page section was not completely verified; follow the stacking rules above, keep tap targets at least 40px, never let mock-up microcopy overflow its card, and treat any finer mobile detail as your own sensible choice rather than measured fact. The page must not scroll horizontally at any width; wide mock-ups scale or clip inside their panels.

## What does not exist

No cookie or consent banner, no chat widget, no exit pop-up, no modal sign-up, no pricing table section on this homepage (pricing lives behind a link and inside FAQ answers), no blog cards, no video player with sound, no autoplay audio, no dark-mode toggle, no language switcher beyond a footer text selector, no search overlay, no cart, no checkout, and no real logos, photographs, provider marks or third-party embeds. There is no parallax hero, no scroll-jacking, no pinned horizontal scroll and no full-screen loader; if an element is not described above, do not add it. The only overlays are the navigation mega-panels and FAQ accordions.

## Build

Build one self-contained page with semantic landmarks: header with navigation, main with one section per numbered part above, footer with link columns. Use a utility-first or hand-written stylesheet, but keep the seven measured colours as the only hex values and define them once as variables. Mock-ups are built from real markup — lists, tables or grids for calendars, definition-style rows for dashboards — not from images, so text stays selectable and the density reads correctly. Placeholder media are labelled boxes with the mist background, hairline border and centred stone-grey label. Interactive pieces: navigation mega-menus on hover and click with keyboard focus support and Escape to close; assistant surface tabs; FAQ accordions using button and region semantics; testimonial show-more; sentence cycling in the events section; all with the durations in the motion table and full reduced-motion fallbacks. Entrance animations trigger once when a section enters the viewport, with small staggers, and content is visible by default if scripting fails. Keep total page weight modest: no webfonts, no image requests, inline SVG only for glyphs. All copy is your own fictional writing in the voice described: plain, confident, sentence case, short lines, concrete numbers invented by you.

## Verify

Check, in order: the hero headline wraps around the inline booking card at desktop, tablet and phone widths without overlap; the navigation panel morphs between menus in about 200ms and the chevron rotates 150ms; every section from hero to footer is present in the order specified, with a sign-up action at least every two sections; only the seven palette hex values appear anywhere in the code; no real brand, person, company, product or domain name appears anywhere, and every link uses the fictional example domain; all media are labelled placeholder boxes; entrance, loop and sequence timings match the motion table, and anything marked not recorded has no invented millisecond value; reduced-motion mode stills every loop and shows all content; the page reads completely with scripting disabled; there is no horizontal scrolling at 390px, 810px, 1280px or 1440px widths; FAQ and tabs work by keyboard alone; and no cookie banner, pop-up, chat widget or modal exists anywhere in the build.
