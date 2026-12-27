---
title: Fernway — Human and Agent Teams in One Chat
sourceUrl: https://bloome.im/
siteType: SaaS & Tech
author: tole
tags: ai agents, group chat, collaboration, saas landing, product preview
---

# Fernway — Human and Agent Teams in One Chat

## Role

You are a senior front-end engineer rebuilding a single marketing homepage for a fictional instant-messaging platform where people and software agents work inside the same group conversations. Build it as one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for scroll reveals, the interactive conversation preview, the hero avatar drift, and the pinned preview zoom. No framework, no build step, no external assets, no network calls.

## Goal

Recreate the live page's structure, hierarchy, spacing rhythm, colour blocking, and motion character as faithfully as the measurements in this specification allow, while every brand, person, agent, model, product, figure, and sentence of copy is fictional. The page must read, top to bottom, as: a slim header with grouped navigation, a centred serif hero statement with orbiting avatar medallions, a large interactive product-preview chat panel with five switchable rooms, a three-card "why teams" band, a three-card collaboration band with small animated proof modules, a model-platform band, a four-card output band, a four-card trust band, a saturated blue closing call to action with a rising product shot, and a dense link footer with a language switcher.

## Rules

- Fictional content only. The brand is "Fernway". People, agents, rooms, companies, models, prices, metrics, and documents named below are invented; do not substitute any real product, model, company, person, or platform-store name anywhere in the build.
- The only real address permitted anywhere is the source address in the front matter. Every link in the build points to a placeholder on the reserved example domain, for example `https://fernway.example/features`, and any email shown uses an `.example` address such as `hello@fernway.example`.
- All imagery is a labelled placeholder box: a flat tinted rectangle with a centred caption naming what belongs there, such as "[Placeholder: product screenshot — conversation list and thread]". Never hotlink, embed, or imitate a real screenshot, logo, avatar photograph, or store badge.
- No cookie banner, consent dialog, privacy notice bar, or tracking prompt of any kind, even as decoration.
- Colours come only from the measured palette in §1. Do not add extra hex values; derive tints with opacity over those colours instead.
- Type is described by character, not by proprietary family name: a warm old-style serif for display statements, a geometric humanist sans for interface and body text, and a plain monospace only for tiny data labels.
- Motion timings come only from §8A. Where §8A says "not recorded", use a plain instant state change rather than inventing a duration.
- Respect `prefers-reduced-motion`: reveals appear in place, the avatar drift and pinned zoom are disabled, and looping proof modules hold a static frame.
- The interactive preview is a demonstration, not a working messenger: room switching works, the composer is inert, and nothing is sent anywhere.

## Replica Specification

One long scrolling homepage. The visual system alternates white and very light grey full-width bands, keeps text near-black and warm, reserves saturated blue for the closing band and small accents, and uses a coral-orange sparingly inside the animated proof modules and avatar medallions. Corners are generously rounded: pills for buttons and chips, roughly 14–24px radii for cards and screenshots, and a larger 32–40px radius on the biggest panels. Section padding is a measured 80px top and bottom on desktop. Headlines are large serif statements, centred in the hero and closing band, left-aligned or centred in the content bands, with small sans eyebrow labels above several of them. Body copy is 14–16px sans at a comfortable line height. The centrepiece is the product preview: a browser-like panel, maximum width about 1120px, split into a conversation list on the left and an active thread on the right, with message bubbles, agent bylines, document cards with stat rows, and a composer bar at the bottom. Below it, repeated card grids carry the argument. The footer is a multi-column link index over a hairline, ending with legal links and a language menu.

## §1 Palette and type

Measured palette — use exactly these seven values and no others:

- Page white: `#ffffff` — hero ground, alternating bands, card faces, message bubbles.
- Warm near-black ink: `#0e0807` — headline and body text, icon strokes.
- Light grey band: `#f5f5f5` — alternating section ground and quiet card fills.
- Saturated blue: `#2556b6` — closing call-to-action ground, focus accents, small highlights, overscroll tint at the page foot.
- Coral orange: `#f36440` — avatar medallion accents and the animated proof-module highlights.
- Soft near-black: `#121313` — primary download button ground and the darkest panel chrome.
- Pale blue wash: `#a9c1e5` — pale end of the hero gradient; selected rows, mention chips, and document-card headers use the saturated blue at low opacity over white, which lands in the same pale family.

Neutrals between these (hairlines, muted captions, shadows) are the ink or white at reduced opacity, never new hex values. Shadows are soft and deep on floating panels — a large blurred drop shadow under the preview frame and the closing screenshot — and nearly absent on flat cards, which separate by ground colour and hairline instead.

Type character:

- Display serif: warm, slightly old-style, moderate contrast, used for the hero statement, every section headline, and the closing statement. Hero size is fluid, measured as `clamp(44px, 5.5vw, 80px)`; section headlines sit around 40px on desktop, with one larger fluid step measured as `clamp(28px, 6vw, 50px)`.
- Interface sans: geometric-humanist, even colour, used for navigation, buttons, cards, chat text, and footer. Sizes measured: 16px body and primary buttons, 14px secondary copy and platform pills, 13px and 12px metadata, 11px and 9px micro-labels inside the preview.
- Monospace: only for tiny tabular labels inside document cards, if at all; keep it plain and unbranded.
- Weights: display serif regular to medium with tight leading; sans medium (500) for buttons, labels, and bylines; sans regular for paragraphs. Letter-spacing is near zero except small uppercase eyebrows, which are tracked out slightly.
- Radii measured: full pills (999px) for buttons, chips, and avatars; 40px and 32px on the largest panels; 24px, 20px, 16px, 14px, 12px, and 8px stepping down through cards, screenshots, pills, and small controls. Chat bubbles use an asymmetric radius with one tight corner, measured in the form `0 24px 24px 24px` and its mirror.

## §2 Header and grouped navigation

A slim top bar on white, full width, with the wordmark placeholder at the left: a small circular medallion placeholder box labelled "[Placeholder: Fernway logo]" beside the word "Fernway" in sans medium. Centre-left navigation is grouped, not flat: four group labels — "Features", "Guides", "Blog", "About" — each opening a wide dropdown panel on hover or focus. The Features panel lists about fifteen fictional entries in two columns (for example "Agents in group chat", "Agent platform", "Personal agent", "Cloud agent", "Agent marketplace", "Skill marketplace", "Multi-agent teams", "Work as one team"); the Guides panel lists about twenty-five short fictional guide titles in three columns; the Blog panel lists about six fictional article titles; About is a plain link. Dropdown panels are white, large-radius, hairline-bordered, with a soft shadow, 14px links, and a quiet hover wash in the pale blue. Right side: a plain "Log in" link and a pill "Download" button in soft near-black with white text. On narrow screens the groups collapse behind a menu button; the exact mobile menu choreography is not recorded, so use a simple disclosure panel with the same grouped lists stacked. The header does not need to be sticky; if it sticks, it stays white with a hairline appearing after scroll — that behaviour is not recorded, so keep it static to be safe.

## §3 Hero statement and orbiting avatars

A vertical gradient ground, measured as saturated blue at the top (solid through roughly the first quarter), easing through a mid blue and the pale blue, and arriving at white by about 84% of the hero height — so the statement sits on blue and the download cluster sits on near-white. Measured hero padding is 48px top, 32px bottom, with an inner canvas up to 1440px wide in a 1440/520 aspect ratio and the copy block centred at about 86% width. The statement mixes the two typefaces line by line: serif regular lines at about 5.56% of the canvas width with −.03em tracking, alternating with sans semibold lines at about 5.97% with −.04em tracking, all in warm ink, centred. Fictional copy in the same cadence: serif "Moving every team", sans "toward human-and-agent", serif "collaboration." Beneath it, a centred serif paragraph, 16px, maximum width about 78 characters, ink: two or three sentences explaining that people and agents share one conversation, challenge each other's drafts, cross-check details, and refine work until it is right. Below the paragraph, the download cluster: one primary pill button, measured 160px wide with 18px vertical padding, soft near-black ground, white 16px medium label "Get started", a small download glyph before the label and an arrow glyph after it; under it a quiet "Also available" caption and a row of five platform pills, each 14px, hairline-bordered, 16px radius, 14px by 20px padding, with a small placeholder glyph box and a generic label: "Desktop A", "Desktop B", "Mobile store", "Phone", "Direct package". The primary button's label and glyph swap to match the visitor's platform class in the original; in the replica, a tiny script may swap the label among those same generic names based on the user-agent class, defaulting to "Desktop A".

Around the statement, six to eight circular avatar medallions float at varied sizes and offsets — placeholder discs in the pale blue, light grey, and coral tints, each captioned in tiny type "[Avatar]" or carrying simple initials of fictional agents. Each medallion slowly rotates its inner ring or portrait disc (see §8A) and, as the visitor scrolls, the whole set drifts outward from the centre in four diagonal directions while blurring and fading (see §8A). One medallion near the centre is the "focus" avatar and does not spin. On mobile the medallion layer is hidden entirely (measured) and the copy block becomes static, maximum width about 520px, with large top padding; serif lines drop to 36px and sans lines to 40px.

## §4 Interactive product preview — five rooms

Directly under the hero, the preview section (measured padding 16px top, 48px bottom) holds the framed panel, maximum width about 1120px, centred, white, large radius, hairline border, deep soft shadow. The frame begins slightly scaled down and, on desktop with motion allowed, pins in a tall sticky track and scales up to full size as it centres (see §8A); on mobile it simply sits in flow at full width.

Inside, two columns. Left column, about one third: a header row "Messages" with a search field placeholder ("Search" with a magnifier glyph), then a list of five room buttons. Each room row shows a small avatar placeholder disc, a room name in 14px medium, a timestamp at the right in 11px muted type, and a one-line preview snippet in 13px muted type, truncated. The five fictional rooms, in order:

1. "Harbour Market Research" — 20:22 — "Looks good. Nice work."
2. "Portfolio Desk" — 19:53 — "That is the risk I hedged…"
3. "Multi-model team" — 16:20 — "Perfect. Send it."
4. "Team Analytics" — 13:26 — "Got it — I will use the requirement card."
5. "Café Menu" — 12:10 — a thumbs-up glyph.

The selected row is washed in pale blue; unselected rows are white with a light-grey hover. Right column: the active room's title bar (room name, member count in muted type, small avatar stack placeholder), the scrolling thread, and a composer bar pinned at the bottom with placeholder text that changes per room ("Send a message…" by default) and inert attach and send glyph buttons. The thread column scrolls internally with overscroll containment, so wheeling inside the thread does not scroll the page, and wheeling outside it does.

Each room's thread is a scripted fictional conversation mixing human and agent messages. Agent messages carry a small avatar disc, an agent name in 13px medium, and bubble text at 14px; human messages align right in a pale-blue bubble. Document cards appear inside threads: white, 16–20px radius, hairline border, a pale header strip with a document title and a small price chip (fictional, for example "$12"), a short summary, and a stat row of three figures (for example "6 priority markets", "$21B estimated market", "19% annual growth"). Write the five threads with this shape:

- Room 1, research: a human briefs the room to prepare a market report for a fictional client expanding into a coastal region; a research agent accepts and mentions a reviewer agent; the reviewer agrees to check logic and sourcing; a draft document card appears with three stats; the reviewer asks for source links, then lists three fixes (two figures need stronger sourcing, one section misses a major player, the conclusion overreaches); the research agent revises; a final document card shows a contents list and revised stats; the reviewer approves; the human closes with "Looks good. Nice work."
- Room 2, portfolio: a human asks an agent to tidy fictional holdings; the agent replies with a summary and a board card (five holdings, a fictional total value, today's change, cumulative change); a second agent flags concentration risk in one fictional ticker and arms two alert lines; a take-profit ticket card shows the fictional sale; the human confirms; later messages report a fictional news shock, the stop triggering, and a close-out card with realised gain and the loss dodged. All tickers, companies, and figures are invented three- or four-letter symbols and round numbers.
- Room 3, multi-model: a human pastes key points for a weekly update (users up, churn up, a launch coming); three agents each draft a version in a different voice — direct, momentum-led, data-first — each as its own message with a subject line and short body; the human picks elements from each; one agent merges them into a final draft; the human says "Perfect. Send it."
- Room 4, analytics: four fictional teammates (product, design, engineering, and a late joiner) scope a lightweight analytics page in short messages — three core metrics, one dashboard, daily refresh, no drill-down, workspace-level filtering only; an agent recaps the decision for the late joiner, who replies "Got it — I will use the requirement card."
- Room 5, café: two fictional people plan one seasonal drink — flavour choice, hot and iced, a fictional price a dollar over the house drink, a zero-budget launch with sample cups and a short pour video, posting times, and a caption-and-sticker draft promised for the evening.

Switching rooms swaps the active row, the title, the thread, and the composer placeholder, and resets the thread scroll to the top. Room switching itself is instant in the original script; any fade is not recorded, so do not add one beyond the reveal system. On mobile the list column collapses to a horizontal room strip above the thread, or the list hides behind the title bar; keep all five rooms reachable and the thread readable at 390px wide.

## §5 Why agent teams work better

Light grey band, 80px vertical padding. Centred serif headline, fictional wording in the same shape: "Why agent teams work better?" Below, three white cards in a row (stacking on mobile), each with a small animated proof module at the top, a serif sub-headline around 20–24px, and two or three lines of 14–15px sans copy:

1. "Cross-checked" eyebrow; headline "Your agents check each other's work."; copy about one drafting, another pushing back, a third catching what is missing, so the surviving version is the sharpest. Proof module: a miniature thread where a mention chip types in, a member row slides in, and a document module rises — looping on the measured cycle in §8A.
2. "Always on" eyebrow; headline "All your agents work here."; copy about bringing several fictional model families and any custom agent into one platform. Proof module: a miniature member list that opens like a thread page, with a cursor travelling to a row and a click pulse — looping on the same cycle.
3. "Shared context" eyebrow; headline "Everyone's input stays in context."; copy about inviting teammates and agents into one conversation and finding the merged document later. Proof module: a thread preview card that cross-fades into a full thread page and back, with a blinking caret in the composer — looping on the same cycle.

The proof modules are built from plain divs, chips, and placeholder bars — no images. Their internal type is tiny (9–13px). They loop continuously and identically in period; phase offsets between cards are not recorded, so start them together.

## §6 Designed to work together

White band. Serif headline: "Designed to work together." Three columns, each with a small placeholder illustration box (labelled, for example "[Placeholder: collaboration illustration — three agents debating]"), a sans medium sub-headline, and a short paragraph:

1. "Cross-role collaboration" — instead of accepting the first answer, agents debate, review, and improve each other's work until the strongest version remains.
2. "One shared conversation" — several fictional model families and any custom agent working in one place, everything in a single thread.
3. "Shared memory" — every discussion, revision, and decision stays in one shared workspace anyone with access can revisit.

Cards here are flatter than §5: illustration box on light grey, text below, no heavy border. Reveal on scroll with the stagger described in §8A.

## §7 One platform, every model

Light grey band. Serif headline: "One platform, every model." Two labelled groups of pill chips, each chip white with a hairline border, a small placeholder glyph disc, and a fictional name in 14px medium:

- "Coding agents": four fictional names, for example "Code Fern", "Pairwise", "Terminal Sage", "Open Grove".
- "Models": seven fictional names with version-like suffixes, for example "Atlas 4.8", "Beacon 5.5", "Comet 3 Pro", "Drift 4.2", "Ember V4", "Fable 4", "Quartz Max".
- A final dashed-border chip: "Bring your own".

Chips wrap into centred rows. Hover lifts the border colour toward ink; the exact hover timing is in §8A. No real model, vendor, or product name appears on any chip.

## §8 Real work your team can ship

White band. Serif headline across two lines: "Real work / your team can ship." Four cards in a row on desktop (two by two on tablet, one column on mobile). Each card: a screenshot placeholder box at the top, measured about 436px wide at full size with a 14px radius and a soft drop shadow, initially translated down so only its top portion shows inside the card's clipped well; when the card scrolls into view the shot rises to reveal the whole frame (see §8A), and it resets when scrolled away so the rise replays. Below the well, a sans medium title and one line of copy:

1. "Project dashboards" — track tasks, priorities, and progress in one place.
2. "Campaign assets" — landing pages, visuals, copy, and reviews produced in one workspace.
3. "Operational reports" — daily updates, headline metrics, and recurring business reports.
4. "Research outputs" — turn data into insights, reports, maps, and visual analysis.

Placeholder captions name the fictional screenshot content, for example "[Placeholder: dashboard screenshot — task board with three columns]".

## §9 Your data stays yours

Light grey band. Serif headline: "Your data stays yours." Four quieter cards, each with a small line-icon placeholder glyph in a pale-blue disc, a sans medium title, and two lines of copy:

1. "Permission control" — set read and write permissions per tool, per agent; each agent touches only what is explicitly allowed.
2. "Isolated execution" — every task runs in its own sandbox; credentials never leave the environment; fully auditable.
3. "Audit trail" — every agent action is logged: who did what, when, and why.
4. "Compliance" — fictional assurance wording only, for example "Independently audited. Regional data-residency options for larger teams." Do not name any real certification, regulation, or standard.

## §10 Closing call to action

Saturated blue band, measured padding 160px top and no bottom padding, centred, overflow hidden, with the inner column gapped 60px. The statement is sans semibold, measured 40px on a 50px line with −.8px tracking, in warm ink directly on the blue — a deliberately low-contrast, poster-like pairing; reproduce it as measured rather than "fixing" it to white. Fictional wording: "Nothing grows alone." Beneath it a 16px serif line, also ink: "Start building with your agent team. Free to try." Then the same download cluster as the hero — primary pill in soft near-black with white label, an "Also available" caption in ink at half opacity, and the five generic platform pills on translucent white so they read against the blue. Below the cluster, a wide product-shot placeholder, maximum width about 960px, 20px radius, deep shadow, rising from the bottom edge so its lower portion is cropped by the band; it scales up as it enters view (see §8A). The page's overscroll tint at the very bottom matches this blue; at the top it is white. That tint switch is a measured script behaviour — replicate it by toggling the root background when scrolled to the foot.

## §11 Footer

The footer sits directly beneath the blue band on the soft near-black ground, with white and translucent-white text, measured padding 48px vertical on mobile and 64px on desktop, 20px horizontal rising to 80px. Top row: logo placeholder and wordmark at the left with a one-line description, "A group chat where people and agents work together." Link columns to the right, each with a small medium heading and 14px links at reduced opacity, brightening on hover:

- "Features": six fictional feature links plus "View all →".
- "Guides": six fictional guide links plus "View all →".
- "Blog": three fictional article links.
- "Company": "About", "Alternatives".

Bottom row over a translucent hairline: "© 2026 Fernway. All rights reserved." at the left; "Privacy" and "Terms" links; and a language switcher button showing the current language with a small globe glyph, opening a menu of five fictionalised language labels (English plus four others written in their own scripts is acceptable as generic language names). All footer links point to `https://fernway.example/...` placeholders. A contact line may show `hello@fernway.example`.

## §8A Motion Table

Sources are labelled per row: "rendered" means observed running in the live page, "measured CSS" means read from the homepage's own stylesheets, "JS literal" means read from the homepage's own inline script. Where sources disagree, rendered behaviour wins.

| Trigger | Element | Effect | Duration / easing | Source |
|---|---|---|---|---|
| Page load | Hero avatar medallions | Fade in from opacity 0 | 600ms, default ease, fill both | measured CSS |
| Continuous | Avatar inner disc (non-focus) | Full 360° rotation, linear, infinite | 26000ms linear infinite | measured CSS |
| Scroll, first 70% of viewport height | Hero avatar set | Drift outward up to 220px per axis by direction, fade to 0, blur up to 12px | Scroll-scrubbed, no fixed duration | JS literal |
| Scroll into view (16% visible, −60px root margins) | Reveal blocks | Rise 24px and fade in; resets on exit and replays | 600ms, cubic-bezier(.14,1,.34,1); stagger delay 80ms per index within a group | rendered + measured CSS + JS literal |
| Scroll into view (32% visible) | §8 card screenshots | Rise from 42% downward offset to fully revealed; resets on exit | 1200ms, cubic-bezier(.16,1,.3,1) | rendered + measured CSS + JS literal |
| Scroll into view | Closing product shot | Scale from .9 to 1 | 900ms, cubic-bezier(.16,1,.3,1) | rendered + measured CSS |
| Preview stage pins (desktop ≥901px) | Preview frame | Scale from .9 to 1 while translating to viewport centre; holds while pinned | 550ms, cubic-bezier(.22,.61,.36,1) | rendered + measured CSS + JS literal |
| Continuous loop | §5 proof modules (mention type-in, member row, module rise, thread preview/page swap, cursor travel, click pulse) | Sequenced miniature thread choreography, fading and rising in percentage keyframes | 6800ms cycle, cubic-bezier(.23,1,.32,1), infinite; mention uses steps(1,end) | measured CSS |
| Continuous | Proof-module composer caret | Blink on/off | 1100ms, steps(2,jump-none), infinite | measured CSS |
| Click | Proof-module thread open / page in | Rise 8–10px, scale from .98, fade in | 360ms / 340ms, cubic-bezier(.23,1,.32,1) | measured CSS |
| Hover | Primary download button icon | Icon width, margin, opacity, and shift animate as the arrow trades places | 420ms cubic-bezier(.14,1,.34,1); opacity 300ms ease | measured CSS |
| Hover | Platform pills | Background, border, and text colour shift; glyph filter shifts | 300ms, cubic-bezier(.4,0,.2,1) | measured CSS |
| Hover | Generic links and chips | Colour / transform shift | 200–350ms, cubic-bezier(.23,1,.32,1) family | measured CSS |
| Dropdown open | Navigation flyout panels and chevrons | Flyout fades and shifts; chevron rotates | Flyout 220ms opacity/transform; chevron 300ms transform | rendered + measured CSS |
| Header state change | Header bar | Width, padding, background, blur, and shadow morph | 400ms, cubic-bezier(.23,1,.32,1) | rendered + measured CSS |
| Room switch click | Preview thread, title, composer text | Instant swap, thread scroll resets to top | Not recorded — no transition in script | JS literal |
| Scroll to page foot | Root overscroll background | Switches white to blue at the bottom, back to white elsewhere | Instant | JS literal |

Anything not listed — mobile menu choreography, language-menu animation, chip press states, focus-ring animation — is not recorded; implement those as instant state changes. Reduced-motion visitors get static end states for every row above.

## Responsive

Measured breakpoints in the homepage styles: 1200px, 1024px, 900/899px, 768/767px, 699px, 560px, and 520px, plus hover-capability queries. Behaviour to implement:

- Above 1024px: full layout as specified; four-card rows in §8 and §9, three-card rows in §5 and §6, preview in two columns, pinned zoom active from 901px up.
- 768–1024px: card rows wrap to two columns; hero statement follows its fluid clamp; preview stays two columns with a narrower room list; navigation groups remain, with tighter gaps.
- Below 768px: single-column cards; section padding reduces from 80px (exact reduced value not recorded — use about 56px); preview list becomes a horizontal room strip above the thread; platform pills wrap to two rows; footer columns stack two-up, then one-up below 520px.
- Below 520px: hero statement at its 44px floor; outermost avatar medallions hidden; download cluster full width with the primary pill centred; closing band top padding reduces (exact value not recorded — use about 96px).
- Touch devices: dropdowns open on tap/focus rather than hover; the pinned preview zoom and avatar drift are disabled below 901px regardless of pointer type.
- The preview thread keeps internal scrolling at every size, with overscroll containment, and message text never drops below 13px.

Mobile rendering was captured at 390×844 and the page ran its reveal, card, and navigation transitions there; the avatar layer and pinned zoom stay off at that width, as specified. Where this specification gives an approximate reduced value it is labelled as not recorded rather than measured.

## What does not exist

- No pricing table, plan comparison, or billing section anywhere on the page.
- No testimonial wall, logo strip of customers, star ratings, or press quotes.
- No sign-up form, email capture field, or password field; conversion is download buttons only.
- No cookie banner or consent prompt (and none may be added).
- No video player, audio, canvas scene, or WebGL element; all motion is CSS and small script.
- No dark-mode toggle; the page is light with one blue closing band.
- No search overlay beyond the small search field inside the preview's room list.
- No real brand, model, store, company, person, ticker, or certification name anywhere; every such label is fictional or generic.
- No working chat: the composer sends nothing, rooms contain fixed fictional scripts, and no account exists behind "Log in".

## Build

Single HTML file, embedded stylesheet, embedded script at the end of the body. Semantic landmarks: header, nav, main, one section per §2–§10 block, footer. Use CSS custom properties for the seven palette values and the two easing curves that recur — cubic-bezier(.14,1,.34,1) for reveals and cubic-bezier(.23,1,.32,1) for interface motion — and reference them everywhere instead of repeating literals. The script has four small jobs: an IntersectionObserver for reveal blocks (threshold .16, root margins −60px, 80ms stagger inside groups, reset on exit), a second observer for the §8 screenshots (threshold .32, reset on exit), the room-switch handler for the preview, and the scroll handlers for avatar drift (desktop and mobile alike, disabled under reduced motion), pinned preview zoom (≥901px only, track height twice the viewport height, pin point 88px from the top), platform-label swap, and overscroll tint. Proof modules in §5 are pure CSS keyframe loops on a shared 6800ms cycle. Placeholder boxes carry visible captions and `role="img"` with an aria-label repeating the caption. Buttons are real `<button>` elements; dropdowns are focusable and close on Escape. Keep total page weight small: no webfonts are required — use local serif and sans stacks matching the character described in §1.

## Verify

- Header front matter is intact and the only real address in the file is the source address; every other link uses the example domain and every email ends in `.example`.
- Search the build for any real product, model, company, store, or person name: there must be none; the brand reads "Fernway" throughout.
- Count distinct hex values in the stylesheet: exactly the seven from §1, no more.
- At 1440×900: hero statement centred with medallions clear of text; preview pins and scales once, then holds; wheeling inside the thread scrolls only the thread; all five rooms switch with correct title, thread, and composer text.
- Scroll the full page twice: reveal blocks and §8 screenshots animate in, reset on exit, and replay on re-entry with the 80ms stagger visible in grouped cards.
- §5 proof modules loop on the 6800ms cycle with caret blink; closing shot scales from .9; overscroll tint turns blue only at the page foot.
- At 390×844: single-column cards, room strip reachable, no horizontal scroll, hero at its size floor, footer stacked, tap targets at least 40px.
- With reduced motion emulated: no drift, no pin zoom, no looping proof motion, all content visible in final state.
- Keyboard only: navigation groups, room buttons, platform pills, and language menu are reachable and operable, with a visible focus ring in the saturated blue.
