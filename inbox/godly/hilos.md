---
title: Roomthread — Team Chat Where Agents Ship
sourceUrl: https://hilos.sh/
siteType: Tech & SaaS
author: agot
tags: team chat, ai agents, serif display, chat mockups, presence dots
---

# Roomthread — Team Chat Where Agents Ship

## Role

You are a senior front-end engineer building a single marketing page for a fictional team-chat product in which software agents are members of the room alongside people. Work only from this specification. The product name, people, agents, workspaces, quotations, and message threads are invented. Product screenshots do not exist: every chat window, avatar, film panel, and illustration is a labelled placeholder built from styled boxes, initials, and abstract shapes. Never imitate a real chat application interface pixel for pixel; build the generic anatomy described here, a channel header, message rows, a working indicator, a preview card, and an approval row.

## Goal

Recreate a calm, confident, editorial product page. The visual character is unusual for developer tooling: a warm off-white ground, a large soft serif for headlines, small grotesque interface text, hairline borders, fully rounded pill buttons, and chat mockups that carry the argument. The argument runs in a loop: plan in the channel, ship from a thread, review in the same room, approve as a person. Sections alternate between a big serif statement and a concrete chat scene, so the reader keeps seeing the claim and then the room where it happens. Presence is a recurring motif: small green dots that breathe, typing dots that pulse in sequence, agent names with avatars and status lines. The page ends with questions answered plainly, a final invitation card, and a dark footer with an oversized cropped wordmark.

## Rules

- One page, in this order: hero card over an illustrated backdrop, meet section, how-it-works chat scene, routing chat scene, film panel, three principles, feature list, workspace name wall, kind words, questions, final invitation, footer. Do not add pricing tiers, integration logo grids, comparison tables, or a signup form.
- Fictionalise everything. The product is Roomthread. People and agents have invented names. Third-party tools are described generically as coding agents and model providers; do not name real products. The chat application it might sit beside is described generically as your existing chat tool.
- The product is free, and that fact is stated in words. No currency symbols, no currency codes, no price figures anywhere.
- Every avatar is an initial in a coloured circle or a labelled placeholder disc. Every film panel is a labelled placeholder with a play button. Workspace names in the wall are invented words.
- Motion follows the motion table in section 8A exactly, including honest source labels: rendered browser events, stylesheet measurements, and script literals are distinguished, and untriggered states are labelled as measured rather than observed.
- Reduced motion is a first-class state: reveals become instant, breathing and typing loops stop or become static, and transitions collapse as described in the table.
- Buttons that would leave the page, such as Create a workspace and Sign in, are inert links with a hash target. Nothing authenticates, nothing is sent.

## Replica Specification

Content column maximum width 1100px with 24px side padding, centred. One wider section, kind words, uses 1400px. Section block padding is 64px on phones and 96px on larger screens. The hero occupies the full first viewport height. Cards use 24px to 28px radius, chat mockups 20px, buttons and chips are fully rounded pills, avatars are circles, and small app-icon tiles use a 28 percent radius. Borders are hairlines; the hero card and the film panel carry a stronger 3px near-black border and a deep soft shadow. Interface text inside mockups is 13px to 14px; marketing body text is 16px to 18px.

## §1 Palette and type

Palette, as exact hex values:

- Warm off-white page ground: #f1f2ee.
- Paper white for cards and mockups: #ffffff.
- Near-black ink: #141510.
- Muted olive-grey for secondary text: #6a6c62.
- Pale sage for chips and quiet fills: #ede7db.
- Hairline border tint: #e0e0d8, derived from the ink at low opacity; implement as ink at 10 percent where possible.
- Presence green: #4cb782.
- Amber accent for warnings and one avatar family: #e0a93b.
- Coral red for destructive or attention states: #e40014, softened variant #ff6568.
- Soft blue-grey panel tint: #ebeff4.
- Soft lavender panel tint: #f3f0f8.
- Soft green panel tint: #e8f1e9.
- Footer ground: #141510 with off-white text #f1f2ee.

Type system. Display headlines use a soft editorial serif with Georgia and serif fallbacks; a free serif with gentle contrast is an acceptable substitute. Interface and body text use a neutral grotesque with system sans fallbacks. Monospace is reserved for channel names, branch names, and diff figures. Scale: hero headline clamp from 30px to 48px, line-height 1.05, letter-spacing minus 0.01em, weight 400. The meet-section headline is the largest on the page, clamp from about 38px to 86px, line-height 0.98, letter-spacing minus 0.02em. Section headlines clamp from about 30px to 54px, line-height 1.03 to 1.05. The questions headline clamps from about 42px to 72px. Principle card titles are 22px serif, weight 600, line-height 1.1. Eyebrow labels are 11px to 12px grotesque, uppercase, letter-spacing 0.12em, muted. Body paragraphs are 16px to 18px, line-height 1.55 to 1.6, muted ink. Buttons are 14px, weight 600. Chat names are 14px weight 600, timestamps 11px muted, message text 14px line-height 1.5.

## §2 Header and hero

The header is absolute over the hero, transparent, 83px tall on desktop. Its contents are centred as a compact cluster rather than spread to the edges: the wordmark Roomthread at 16px weight 600, then navigation links Docs, Developers, Download, Blog, Changelog at 14px in ink at 75 percent, each a pill with 12px horizontal and 6px vertical padding, then a near-black pill button Sign in with off-white text. Hovering a nav link fills it with ink at 5 percent and brings the text to full ink, following the rendered 120ms row in the table. On phones the middle links hide, leaving the wordmark and Sign in.

The hero backdrop is a full-viewport illustrated placeholder scene in the off-white ground tint, with abstract shapes suggesting a room: soft rectangles, a horizon line, and a few floating discs, all aria-hidden and labelled in code as placeholder art. Centred in it, a white card, maximum width 672px, 24px radius, 3px near-black border, shadow offset 18px down with 80px blur at 18 percent black, padding 40px vertical and 24px horizontal, 40px horizontal on larger screens, text centred. Inside, from top: a small presence row with three avatar discs, one agent disc with a breathing green dot, and the caption People and agents, present; the headline Your team and agents, in the same room, serif at the hero step, maximum width 16 characters per line; a muted paragraph, Roomthread is a team chat where agents are members. Ask for a change in a channel and agents ship real pull requests. Other agents review. People approve; a button row with a near-black pill Create a workspace and an outlined pill with a play triangle, Watch the launch film; and a small line, Roomthread is free. Agents run on your machine, on your own account, with an underlined link Connect yours. The card enters with the landing-enter motion in the table. At the bottom centre of the viewport, a Learn more pill with a down chevron, off-white fill, 2px near-black border, which smooth-scrolls to the meet section. Two small circular utility buttons sit fixed at the bottom left and bottom right corners, 36px diameter, white fill, hairline border, icon only, with accessible labels; they are decorative furniture and may toggle nothing.

## §3 Meet section

Eyebrow: Meet Roomthread, lowercase styling is acceptable as a deliberate casual touch, but keep the other eyebrows uppercase for contrast; choose one treatment and be consistent within the section. Headline at the largest step, three lines: Plan in the channel. Ship from a thread. The words channel and thread may carry small inline pill decorations, a hash chip before channel and a reply arrow before thread, set in the grotesque at about one third of the headline size, vertically centred. Paragraph, maximum width 640px: You ask in plain words. Agents ship to the repository and report back with a preview, a diff, and caveats. You review. They iterate. Below, a wide placeholder illustration panel, 20px radius, soft blue-grey tint, showing an abstract room diagram: three columns labelled Ask, Ship, Approve, connected by a line, each with an avatar disc and a status chip. This panel is decorative and labelled as placeholder art. Reveal behaviour follows the reveal row in the table.

## §4 How it works chat scene

Eyebrow: How it works. Headline: One room, the whole loop. Paragraph: A designer asks in plain words. An agent opens a branch, ships a preview, and reports back. A human approves. No tab-switching, no hand-offs. It all happens where the conversation is. Then the chat mockup, white, 20px radius, hairline border, soft shadow, maximum width 820px. Channel header row: hash symbol and the channel name web-redesign in monospace, a presence cluster of four avatar discs with one breathing green dot, and a member count. Message one: avatar disc with initial C, name Mina, time 9:41, text asking to make the pricing headline bigger and add a customer testimonial. Message two: agent avatar with a small Agent chip, name Atlas, time 9:41, reply that it is bumping the headline to 48px, pulling a quote from the docs, and opening a branch. Working row: three typing dots pulsing in sequence with the delays in the table, beside the text Atlas is working. Result card inside the thread: title Pricing page, bigger headline plus testimonial; a Preview button; a pull request chip reading PR 128 with plus 42 and minus 7 in green and red monospace; a summary line that the headline is now 48px and left-aligned with a testimonial block under the fold; a Caveats label with the note that the mobile testimonial wraps to two lines and should be verified on small screens; a To do label with the note to swap in a real customer photo, which in this replica means a labelled placeholder portrait. Approval row: a green check disc, the text Approved by Mina. Ship it, and a final message from Mina at 9:48, Looks great. Approved. The mockup is static content; only the typing dots, presence dot, and hover states move. Do not simulate a live typing sequence that rewrites messages.

## §5 Routing chat scene

Eyebrow: What team chat cannot do. Headline: Managers route. Specialists ship. Chat mockup in the same anatomy, channel name ship-room. Message one: name Tomas, time 2:03, asking for a new checkout step and the schema change to back it. Message two: agent name Manager with Agent chip, time 2:03, replying that there are two pieces and it is routing the interface work to one specialist and the migration to another, with the two agent names shown as mention chips. Two working rows in parallel: the first specialist building the new checkout step, the second writing the orders migration with row-level security. Each working row has its own typing dots. Closing paragraph under the mockup: One request, two specialists working in parallel, each reporting back its own preview and diff for review. The two working rows sit side by side on desktop and stack on phones.

## §6 Film panel

A full content-width button panel, aspect ratio 16 by 9, 28px radius, near-black ground, 3px near-black border, deep shadow, overflow hidden. Inside, a labelled placeholder still: abstract shapes suggesting a desk, a window, and a small fox-like mascot silhouette drawn from simple shapes, with the caption Launch film placeholder in small off-white type at the bottom left. Centre: a circular play button, 64px, white fill, near-black triangle, which scales and fades slightly on hover following the rendered rows for the film button. Clicking the panel swaps the still for a labelled placeholder player state with a progress rail and a pause button; no real media loads. The panel shadow deepens on hover over 200ms as rendered. Keep the whole panel a real button element with an accessible label.

## §7 Three principles

Eyebrow: Why a room, not a bot. Headline: Bots visit. Members belong. Three columns on desktop, stacked on phones, each with a small icon disc, a 22px serif title, and a muted paragraph. Column one, Members belong: Agents in Roomthread have names, presence, and memory. They are in the room before you ask and accountable after. Column two, The repository is in the room: Branches, pull requests, and deploy previews unfurl in the channel, and a person approves every merge. Column three, Neutral by design: Bring whichever coding agent and model you prefer, and switch any time. The room does not care whose model it is. Column titles in the reference repeat the headline rhythm; keep the three titles short and parallel.

## §8 Feature list

Eyebrow: Why Roomthread. Headline: As familiar as team chat, but it ships code. Six feature rows in a two-column grid on desktop, one column on phones. Each row: an icon disc, a 16px weight 600 title, and a muted sentence. Rows: Agents as members, they have names, avatars, and presence, mention them like anyone else. Bring your own agent, your preferred coding agent running on your own machine. Pull requests and previews unfurl, branches, pull requests, and deploy previews render right in the channel. A human approves every merge, agents propose and the audit log shows who approved what. Queryable project memory, the room is the system of record and agents learn your repository over time. Model and agent neutral, no lock-in, switch models or agents whenever you want. Rows have a hover state lifting the background to white with a hairline border appearing, following the 200ms colour rows in the table. Icons are simple geometric glyphs drawn inline, never an icon font.

## §8A Motion Table

Sources are labelled honestly. CDP rendered means the animation was observed starting in a real browser capture of the reference page during load, hover, and scroll interaction. CSS measured means duration and easing were read from stylesheet declarations with variables resolved against their definitions, excluding utility-framework per-element variables and reduced-motion redefinitions. JS literal means values came from script or inline style configuration. Rendered evidence outranks stylesheet measurement, which outranks script literals. The capture recorded nine events on load and scroll alone, and fifty-five events once hover interaction was added; the genuine rows below are drawn from both passes. Loading-art and skeleton animations exist in the stylesheet for other surfaces and are listed once, honestly, as not part of this page.

| # | Trigger | Element / property | From to | Duration / delay / stagger (ms) | Easing | Scroll | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero card, transform translateY | 10px to 0, opacity constant at 1 | 550 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | None | Plain CSS keyframes; no library needed | Card at rest immediately | CDP rendered |
| 2 | Always, presence indicator | Green presence dot and presence label, opacity | 1 to 0.6 and back | 2000 loop / 0 / 0 | ease-in-out in stylesheet, reported linear by capture timing | None | Plain CSS keyframes | Dot static at full opacity | CDP rendered, five instances |
| 3 | Working row visible | Three typing dots, opacity | 0.3 to 1 at 35 percent, back to 0.3 | 1300 loop / delays 0, 150, 300 / 150 | ease-in-out | None | Plain CSS keyframes with per-dot delay | Dots static at 0.6 opacity | CDP rendered |
| 4 | Hover on nav link | Nav pill, background colour and text colour | Transparent and ink 75 percent to ink 5 percent and full ink | 120 / 0 / 0 | cubic-bezier(0.4, 0, 0.2, 1) | None | Plain CSS transition | Instant | CDP rendered, twenty events |
| 5 | Hover on pill button | Button, background colour and text colour | Resting fill to hover fill | 120 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | None | Plain CSS transition, the fast duration token | Instant | CDP rendered |
| 6 | Hover on underlined text link | Link, text decoration colour | Ink 35 percent to full ink | 120 / 0 / 0 | cubic-bezier(0.4, 0, 0.2, 1) | None | Plain CSS transition | Instant | CDP rendered |
| 7 | Hover on film panel | Play disc, opacity and transform | Resting to slightly scaled and dimmed; overlay tint from transparent to black 10 percent | 200 / 0 / 0 | cubic-bezier(0.4, 0, 0.2, 1) | None | Plain CSS transition | No scale | CDP rendered |
| 8 | Hover on film panel | Panel, box shadow | Soft shadow to deeper shadow | 200 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | None | Plain CSS transition | Shadow constant | CDP rendered |
| 9 | Hover on feature row and kind-words card | Row background, title colour, muted text colour | Transparent to white, muted to ink | 200 / 0 / 0 | cubic-bezier(0.4, 0, 0.2, 1) | None | Plain CSS transition | Instant | CDP rendered |
| 10 | Press on any pill button, the press treatment | Button, filter, background, colour, border colour, opacity, shadow | Resting to pressed tint while active | 120 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1), the fast token with the out ease | None | Plain CSS transition on six properties | Instant | CSS measured |
| 11 | Section enters viewport | Reveal elements, opacity and transform | Dim and offset to resting | 450 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | IntersectionObserver once per element | Plain CSS transition plus observer; free alternative is a scroll-trigger library | Resting state immediately | CSS measured |
| 12 | Home surface elements mount | Rise elements, opacity, blur filter, transform | Opacity 0, blur 5px, translateY 8px, scale 0.985 to opacity 1, no blur, translateY 0, scale 1 | 320 / 50 per index / 50 | cubic-bezier(0.16, 1, 0.3, 1) | None; mount order stagger | Plain CSS keyframes with a per-element index variable | Delay removed, elements visible | CSS measured |
| 13 | Art layer swap in hero backdrop | Backdrop layers, opacity | Outgoing 1 to 0, incoming 0 to 1 | 240 / incoming delay 420 nominal / 0 | cubic-bezier(0.45, 0, 0.2, 1) for exit, cubic-bezier(0.16, 1, 0.3, 1) for enter | None | Plain CSS keyframes | Single static layer | CSS measured, not triggered in capture |
| 14 | Generic fade entrances in product surfaces | Panels, opacity, with directional variants translating 8px | 0 to 1 | 180 base, 120 fast / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | None | Plain CSS keyframes, both fill mode | Instant | CSS measured |
| 15 | Scale-in for menus and dialogs | Panel, opacity and scale | 0 and 0.96 to 1 and 1 | 180 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | None | Plain CSS keyframes | Instant | CSS measured |
| 16 | Reaction added in chat | Reaction chip, opacity and scale | 0 and 0.8 to 1 and 1 | 180 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | None | Plain CSS keyframes | Chip appears instantly | CSS measured, product surface only |
| 17 | Step completes in a run | Step row, opacity and translateY | 0 and 6px to 1 and 0 | 220 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | None | Plain CSS keyframes | Instant | CSS measured, product surface only |
| 18 | Agent working orbit indicator | Orbit ring, rotation | 0 to 360 degrees | 1450 loop / 0 / 0 | cubic-bezier(0.45, 0, 0.2, 1) | None | Plain CSS keyframes | Ring static | CSS measured, product surface only |
| 19 | Run settles after completion | Run card, transform | Slight overshoot to resting | 200 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | None | Plain CSS keyframes | Instant | CSS measured, product surface only |
| 20 | Landing surface entrance variant | Landing card, opacity and translateY | 0 and 12px to 1 and 0 | 550 / 0 / 0 | cubic-bezier(0.16, 1, 0.3, 1) | None | Plain CSS keyframes | Instant | CSS measured; the rendered hero used the translate-only variant in row 1 |
| 21 | Inline press feedback on avatar and chip controls | Control, transform and filter | Resting to pressed scale with a brightness shift | Transform 90, filter 260 / 0 / 0 | cubic-bezier(0.2, 0, 0, 1) for transform, ease for filter | None | Inline style transition; free alternative is a utility class with the same values | No scale | JS literal from inline styles, fourteen instances |
| 22 | Duration and easing token system | All token-driven transitions | Fast 120, base 180, slow 240, page 320 | 120, 180, 240, 320 / 0 / 0 | Out ease cubic-bezier(0.16, 1, 0.3, 1); in-out ease cubic-bezier(0.45, 0, 0.2, 1) | Page token also drives route push and pop transitions at 320 | CSS custom properties; no library | Tokens collapse to 0.01ms under the reduced-motion block | CSS measured |
| 23 | Caret in composer mockup | Text caret, opacity | 1 to 0 step | 1050 loop / 0 / 0 | step-end | None | Plain CSS keyframes | Caret steady | CSS measured, only if a composer mockup is shown |
| 24 | Loading artwork on other surfaces | Loading illustration, opacity, float, sway | Gentle pulse, rise, and tilt loops | 2100, 2400, 2700 loops / 0 / 0 | ease-in-out | None | Plain CSS keyframes | Static illustration | CSS measured, explicitly not on this page and not counted as genuine page motion |

Token note: two definitions of the out and in-out eases exist in the stylesheet, a framework default pair and the product pair; the product pair in row 22 governs the marketing surface, while utility transitions at 120ms and 200ms resolve to cubic-bezier(0.4, 0, 0.2, 1) as rendered in rows 4, 6, 7, and 9. Preserve that distinction rather than unifying every transition to one curve.

## §9 Workspace name wall

Eyebrow centred: Workspaces shipping on Roomthread. Below, a wrapping wall of seventeen invented workspace names at 18px, 22px on larger screens, weight 500, ink at 45 percent, each preceded by a small coloured tile with an initial, gaps of 24px horizontal and 16px vertical, centred. Names are invented two-word or one-word labels in the spirit of small teams: Harbor House, Agent Friends, Bramble Club, North Field, Fern Studio, Copper Labs, Paper Works, Rolly Team, Mia Lane, Lavender Co, Ciara Studio, Union Labs, Kai Studio, Hazel Team, Misha Lab, Tarragon, Linnea. Hovering a name brings it to full ink over 200ms. The wall is decorative social proof; names are not links.

## §10 Kind words

Wider section, maximum width 1400px. Eyebrow: Kind words. Headline: Take their word for it. A grid of quotation cards, three columns on desktop, two on tablet, one on phones, each white, 20px radius, hairline border, 28px padding, with a quotation at 16px line-height 1.6, then an avatar disc with initial, an invented name at 14px weight 600, and a role at 13px muted. Four quotations, invented paraphrases: a product designer calling it a communication tool from the future, with transparency about what agents are doing; an artificial intelligence and foresight specialist saying nothing had given the same wow factor, that agent activity is visible, and that it moved from cool demo to daily workflow in days; a senior product design manager praising how juggling projects and handling pull requests became painless; a designer and developer saying the path from idea to merged pull request felt polished and quickly became part of the daily process. Card hover follows row 9 of the table. No star ratings, no logos.

## §11 Questions

Eyebrow: Questions. Headline at the largest question step: Fair questions. Six numbered rows, each with a two-digit index in muted monospace, a question at 18px weight 600, and an answer paragraph at 16px muted, maximum width 720px, separated by hairlines. All answers visible; this is not an accordion, because no expansion motion was rendered for these rows. Questions and answer substance: What is Roomthread; team chat with channels, threads, and mentions, where coding agents are members who ship pull requests back into the conversation. Do agents run on my machine or yours; yours, connected from your own machine through a small daemon or a protocol bridge, with no hosted agents. What does it cost; nothing, the product is free and agents run on your own accounts, so you pay your model provider directly. Which models and agents work; any of them, neutrality is the point, with no lock-in. Is my code safe; agents propose and people approve, work lands as pull requests with previews and diffs, a person approves every merge, and the audit log shows who approved what. Does it replace our existing chat tool; it does not have to, teams usually start with one project room where shipping happens and keep the rest where it is.

## §12 Final invitation

A centred card echoing the hero: white, 24px radius, hairline border, soft shadow, padding 64px vertical. Headline serif at 48px weight 600: Put an agent in the room. Line beneath: Roomthread is free. Bring your own agent. One near-black pill button: Create a workspace. A small presence row above the headline repeats the avatar discs and breathing dot from the hero, tying the page closed. Behind the card, the same abstract backdrop shapes at lower opacity.

## §13 Footer

Near-black ground #141510, off-white text, top padding 64px. First line, serif at 28px: People plan. Agents ship. Everyone in the same room. Link columns: Product with Watch the film, Download apps, Developers, Changelog, Blog; Company with About, Contact, Privacy, Terms; Account with Get started and Sign in. Column headings are 11px uppercase muted. Links are 14px off-white at 80 percent, full on hover over 200ms. A bottom row with a hairline above: copyright 2026 Roomthread, and the line Model and agent neutral. A human approves every merge. Behind and below, an oversized cropped wordmark spelling the product name in individual letters across the full width, serif, off-white at 8 percent, partially cut off at the bottom edge, aria-hidden. A small credit line may note a fictional surfacing venue; keep it invented or omit it.

## Responsive

At 768px and above, section padding grows to 96px, the principles become three columns, features two columns, and kind words three columns at wide widths. Below 768px, navigation links hide except wordmark and Sign in, the hero card padding tightens, the meet headline is about 38px, chat mockups keep their anatomy with smaller gutters, working rows stack, and the name wall wraps tighter. At a 390px phone viewport the reference capture showed the hero headline at about 30px, no horizontal overflow, and a page height of roughly nine thousand eight hundred pixels; match that order of magnitude. The hero card must never touch the viewport edges: keep at least 16px of backdrop visible on each side. Chat result cards wrap their chips onto two lines rather than overflowing. Nothing scrolls horizontally.

## What does not exist

There is no pricing table, no paid tier, no signup form, no password field, no integration directory, no comparison chart, no documentation content, no blog listing, no live chat widget, and no real film. The questions are not an accordion. The chat mockups do not accept input and do not simulate messages arriving. There is no dark-mode toggle on the marketing surface, even though product-surface tokens exist in the stylesheet. Do not add testimonials with star ratings, customer logo images, or download badges. The corner utility buttons do not open menus in this replica.

## Build

Use semantic landmarks and real buttons for the film panel and Learn more control. Define the duration and easing tokens from row 22 as CSS custom properties and use them consistently, while keeping utility colour transitions on their rendered 120ms and 200ms values. Reveal elements use an IntersectionObserver adding a visible class once, with the 450ms transition from row 11; elements already in view on load reveal immediately without a flash of hidden content, so set the initial state from script rather than markup where possible. Presence dots, typing dots, and the hero entrance are pure CSS keyframes. Avatars are discs with initials and per-person background tints from the palette; agent avatars carry a small Agent chip and a presence dot. Keep all invented copy in one content object. Focus states use a 2px ink outline offset by 2px, visible on both grounds. The film panel toggles a placeholder player state with aria-pressed. Respect the reduced-motion block: transitions and animations collapse to 0.01ms, rise delays are removed, and loops stop.

## Verify

Check the following before calling the build done. Section order matches sections 2 to 13 with no extra blocks. Palette hex values from section 1 are the only colours used, apart from tints of ink. Hero headline is 48px on desktop and about 30px at 390px wide, with no horizontal overflow at any width. Every motion row is implemented with its stated duration, delay, stagger, and easing, and source labels survive in code comments, including the honest note that loading-art rows are not page motion. Typing dots run at 1300ms with 0, 150, and 300ms delays; presence dots breathe at 2000ms; the hero card enters over 550ms translating 10px. Nav hover transitions render at 120ms and feature-row hovers at 200ms. Reduced-motion emulation stills every loop and makes reveals instant. No currency symbol or code appears; the free claim is in words. No real product, company, or person is named. Every media surface is labelled a placeholder. Keyboard navigation reaches the film panel, Learn more, and all links with visible focus.
