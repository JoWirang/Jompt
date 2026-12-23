---
title: Maren Voss — The Verdict Machine
sourceUrl: https://baptistebouault.com/en/
siteType: Portfolio
author: tole
tags: portfolio, ai-engineer, scroll-story, dark, case-studies
---
# Maren Voss — The Verdict Machine

## Role

You are a front-end engineer building a single-page personal portfolio for a fictional AI systems engineer. The page is not a generic résumé with a hero, three cards and a footer. It is a slow, cinematic scroll story: a four-part machine standing in a dark bay at dusk explains, layer by layer, how the engineer separates what a language model may propose from what deterministic code must decide. Only after that argument has been made does the page present five production case studies, a short background timeline, and a quiet contact ending over the same water.

Build it as one self-contained page. Every visual is a labelled placeholder box or a CSS/SVG construction you draw yourself; do not fetch stock photography, do not hotlink imagery, and do not reproduce any real person's name, employer, clients, email address or copy. All names, organisations, dates and claims below are fictional and must stay fictional.

## Goal

A visitor who scrolls the whole page should understand one sentence without ever reading a pitch deck: "The model proposes; the code decides." The first screen establishes the person and the machine. The next four full-height chapters walk a single concrete request through four layers — interface, model proposal, code verdict, client system. A proof chapter then deliberately injects an error to show the guardrail catching it. The five case studies that follow are presented as instruments arranged around that same machine, each with a status line proving it runs in production. The page ends the way it began: name, water, low sun, and one email address with a copy button.

The emotional register is calm, precise and slightly maritime-industrial: deep blue-black water, warm off-white type, four signal colours used like instrument lights, enormous condensed display lettering for the name, and small tracked-out uppercase labels for navigation and metadata. Nothing bounces, nothing pops, nothing uses a drop-shadow card. Motion is slow fades, gentle image scaling, underline offsets creeping outward, and scroll-linked chapter changes.

## Rules

- One page only. Navigation items may point to in-page anchors or to placeholder routes on a `.example` domain; they must not lead to real sites.
- Fictional content only: the engineer is "Maren Voss", the contact address is `hello@maren-voss.example`, and every client, employer and product named below is invented. Never substitute a real identity.
- Media are labelled placeholder boxes with a short caption inside the box describing the intended scene (for example "Placeholder: four-part machine above dark water at dusk"). Placeholder boxes must still occupy the exact layout space, aspect ratio and layering the real imagery would, so the composition reads correctly without any image files.
- No cookie banner, no consent dialog, no newsletter modal, no chat widget, no pop-up of any kind.
- No invented motion numbers. Use only the durations and easings given in §8A; anything not listed there is "not recorded" and should be implemented as an instant state change or a plain fade you do not advertise as measured.
- Respect `prefers-reduced-motion: reduce` by disabling animations and transitions entirely, and provide a visible "Turn off animation" control near the top that does the same thing on demand.
- Keep text readable over imagery at all times with a dark gradient veil behind copy columns; never place body text directly on a bright part of a placeholder scene.
- Accessibility is structural, not decorative: skip link first, one `h1`, chapters labelled with `aria-label`, the layer indicator announced as "Layer N of 4", focus-visible states at least as clear as hover states, and the copy-email button reporting "Copied" through a live region.

# Replica Specification

## §1 Palette and type

The palette is a night-harbour scheme measured from the reference stylesheet. Use exactly these seven colours as your named tokens and no others as flat fills:

- Deep bay background: `#04121c` — the page ground, chapter grounds, and the colour text sits on.
- Warm paper ink: `#f4f1ea` — primary text, the giant name, hairlines at reduced opacity.
- Signal green: `#2be3a0` — layer 4 / "in production" status dot / success states.
- Signal blue: `#38a6ff` — layer 3, the deciding code.
- Signal amber: `#ffc233` — layer 2, the proposing model, and hold/warning states.
- Signal pink: `#ff3d81` — layer 1, the interface layer.
- Deny coral: `#ff6a5e` — the injected-error verdict and refusal states only; never decorative.

Derived tones are made only by lowering the opacity of the ink colour (roughly 80% for secondary text, 62% for tertiary text, 18% and 36% for hairline rules) or by darkening the background colour for raised panels. Do not introduce a second blue, a grey scale, or a white. The four signal colours always appear in the same order — pink, amber, blue, green — whenever the four layers are listed together, so colour alone tells the reader which layer they are in.

Typography has three voices, all sans-serif, distinguished by width and weight rather than by novelty:

1. Display voice: a heavy, condensed, uppercase grotesque for the engineer's name and chapter headlines. The name is set at a fluid size that can reach roughly 200px on a wide screen, line-height about 0.86, letter-spacing near zero, with a very soft warm glow so it feels lit by the scene rather than pasted on it. Chapter headlines use the same voice at a smaller fluid size, roughly 52–112px depending on chapter.
2. Text voice: a neutral humanist sans for body copy, fluid between about 16px and 18px, line-height about 1.62. Paragraphs are short — two or three sentences — and the measure is capped near 50rem so lines stay calm.
3. Instrument voice: a slightly technical grotesque used for navigation, labels, codes and metadata, set small (12–15px), uppercase where it labels, letter-spacing around 0.14em. Layer codes ("Layer 1 of 4"), case-study codes ("S1"–"S5"), dates and status lines all speak in this voice.

Layout rhythm: a fluid page gutter between 18px and 36px. Chapters are full viewport height (100svh, minimum about 520px) with overflow hidden, because each chapter is a scene, not a document section. Below the scene chapters, the case-study and background blocks return to normal document flow with generous top padding (fluid, roughly 48–96px) and the same gutter.

## §2 Header and navigation

The header is absolute over the first scene, not sticky in the usual sense: it sits at the top with half-gutter vertical padding, full gutter horizontal padding, in the instrument voice at 12px uppercase with 0.14em tracking. Left: the wordmark "Maren Voss" followed by a quieter descriptor "AI systems engineer" on the same line or stacked on narrow screens. Centre/right: four nav links — "Systems", "Background", "Method", "Contact" — in secondary ink, brightening to full ink on hover with a 1px underline that grows from 0 to full width (see §8A). Far right: a language switcher showing "EN" with a screen-reader-only expansion, implying a second language version exists.

Two utility elements live outside the visual header flow. First, a "Skip to content" link, visually hidden until focused. Second, a small "Turn off animation" toggle, reachable by keyboard early in the tab order, which adds a class that kills all animation and transition on the page and remembers nothing beyond the session. A thin progress hairline may run along the very top edge, scaling horizontally as the reader moves through the scene chapters; its exact scroll-linked timing is not recorded, so implement it as a direct function of scroll position with no easing of its own.

The header fades rather than slides when the scene chapters take over the screen; the measured fade is listed in §8A. It must never cover chapter headlines: chapter copy is vertically centred or lower-third, well clear of the header band.

## §3 Hero chapter — the name on the water

The first chapter is a full-height scene: a placeholder box filling the viewport, captioned "Placeholder: the bay at dusk — a four-part machine above dark water, low sun, the engineer's name standing on the sea." The scene is layered: water and sky gradient in the background colour family, the machine silhouette centred slightly right of middle, and a dark veil gradient rising from the bottom so the name and copy stay legible.

The name is the composition. "MAREN" and "VOSS" are set in the display voice, uppercase, arranged so the machine visually stands between or behind the two words — on wide screens a three-column grid (word / machine gap / word) achieves this; on narrow screens the words stack. Under the name, a one-line role statement in the text voice at roughly 18–24px: "AI systems engineer and technical lead of a small B2B software studio." Then two short paragraphs, maximum three sentences total, in secondary ink:

- "I build assistants that work for real clients — a climbing gym's phone line, a bookkeeping firm's document desk."
- "The model understands the request and proposes. My code checks and decides before anything is done."

Two actions close the chapter: a primary text link "See the five case studies" and a secondary link "Write", both underlined with the offset-underline treatment from §8A. A small copyright line sits in a corner in tertiary ink: "© 2026 Maren Voss. All rights reserved." Nothing else competes with the scene — no badges, no logos row, no scroll arrow animation beyond a static hint if you choose to include one.

## §4 The four layer chapters

Four consecutive full-height scene chapters, each with its own placeholder scene, its signal colour, and the same internal layout so the reader feels the machine being taken apart one layer at a time. Each chapter contains: an instrument-voice eyebrow "Layer N of 4" in the layer's signal colour, a display-voice headline, and one short paragraph in secondary ink, placed in a copy column over a dark veil on the left while the scene's subject occupies the right and centre. A fixed side indicator (four ticks labelled S1–S5 is for later; here four layer ticks) may show progress through the layers; keep it minimal and keyboard-invisible since it duplicates the eyebrows.

The fictional worked example running through all four chapters is a member of a climbing gym asking to cancel tonight's session:

- Layer 1 — Interfaces (pink). Scene placeholder: "a listening dish receiving calls, documents and invoices." Copy: a member phones their climbing gym and says, "Cancel my session tonight." The point: requests arrive as speech, messages and paper, messy and human.
- Layer 2 — The model proposes (amber). Scene placeholder: "a glass sphere held in concentric rings." Copy: the model understands the request and proposes cancelling. It calculates nothing and decides nothing; a proposal is not a verdict.
- Layer 3 — The code decides (blue). Scene placeholder: "a lock with an iris mechanism." Copy: ordinary code checks the gym's notice-period rule and decides. For tonight's session the verdict is: past the notice period, so the cancellation is charged. The model announces the verdict without recomputing it.
- Layer 4 — Client systems (green). Scene placeholder: "a mooring ring tied to the shore." Copy: the cancellation is written into the gym's own software first; nothing is confirmed to the member before that write succeeds.

Each chapter's scene image treatment is identical: placeholder fills the chapter, copy column veiled, signal colour used only for the eyebrow and a small tick — never as a background wash. Chapters change on scroll; there is no carousel, no next/previous button, and no autoplay. If you add scroll-linked parallax to the scene placeholders, keep it subtle and do not claim a measured duration for it — none is recorded.

## §5 Proof chapter — inject the error

After layer 4, a proof chapter breaks the pattern. The scene placeholder shows "the machine pulled apart, its four parts stacked vertically above the water." The headline is a claim, set in the display voice at a moderate size: "The proof". Body copy gives a test result in plain language, for example: "In my own tests, a model left alone got this notice-period calculation wrong eight times out of eight on long notice periods." A small source note in the instrument voice reads "Source: internal study".

The interactive centrepiece is a button labelled "Inject this error" with a small status dot. Pressing it runs a scripted, fictional sequence in place: a panel labelled "S1 · Injected error" states "The model proposes a free cancellation." Then a second panel, "The code decides", answers in the deny coral: "The code recomputed the notice period: too late — the cancellation is charged. The model passes it on without recomputing." The sequence demonstrates the guardrail rather than describing it. The button must be a real button, keyboard-operable, with `aria-pressed` or an equivalent state, and the result panels must be readable by assistive technology when they appear. The timing of the panel reveal is not recorded; use a simple fade from §8A or an instant swap under reduced motion. Pressing again may reset the sequence to its initial state.

A closing line under the panels bridges to the case studies: "At the centre, the machine I build. Around it, each instrument is a case study."

## §6 Five case studies — index chapter

A full-height scene chapter introduces the portfolio proper. Scene placeholder: "looking down on the bay — the machine at the centre, five instruments arranged around it." Eyebrow in the instrument voice: "Five case studies". Headline: "All in service at clients." Below, an index list of five rows, each row a link with a code and a short name, in the instrument voice, hairline-separated:

- S1 — Voice receptionists
- S2 — Gym platform
- S3 — Bookkeeping audit
- S4 — Restaurant purchasing
- S5 — Agent-driven delivery

Rows brighten from secondary to full ink on hover/focus with the growing 1px underline treatment. The index is navigation, not decoration: each row anchors to the matching card in §7. A screen-reader label on the list reads "S1 to S5, systems in service at clients".

## §7 Case-study cards — "Where to start"

Below the scenes, document flow resumes. Section headline "Where to start" with a one-line introduction: "Five case studies, each proving a skill the others do not." Then five large link-cards in a single column (or a two-column grid on very wide screens if the measure allows), each card containing: a 2:1 placeholder thumbnail with an instrument caption, the code "S1"–"S5" in the instrument voice, a title in the text voice at roughly 20px, a two-sentence description in secondary ink, and a status line with a green dot: "In production since June 2026" style, each with a different fictional month.

The five fictional studies:

1. S1 Voice receptionists — thumbnail placeholder "an acoustic horn on a gimbal". Assistants that run a company's phone line in real time: they book and cancel inside the company's software, and otherwise transfer the call or take a message. In production since June 2026.
2. S2 Management platform for a climbing gym — thumbnail placeholder "a kettlebell-shaped float ringed by four lights". Members, schedule, training plans and prospects, with companion apps for members and coaches. In production since September 2026.
3. S3 Bookkeeping audit platforms — thumbnail placeholder "two balance pans loaded with plates on a mast". Working platforms for two fictional audit firms where engagement files are prepared from tax returns to confirmation letters, drafted in several languages. In production since June 2026.
4. S4 Purchasing agent for restaurants — thumbnail placeholder "a raft carrying three strapped crates with tags". Turns chefs' messages into priced orders: for each line, a product, a supplier and a price. In production since October 2026.
5. S5 Agent-driven delivery under human control — thumbnail placeholder "a canal section with three gates". A method for evolving software already used by clients with coding agents: some write changes, others check them, and the engineer makes the trade-off calls. In service since July 2026.

Card hover behaviour is measured and specific (see §8A): the thumbnail scales very slightly and fades to full opacity, and the title gains an underline. Cards are single links wrapping the whole card; do not nest buttons inside them. After the five cards, repeat the primary link "See the five case studies" as a closing action.

## §8 Background timeline

A compact block, same measure as §7, headline "Background". Three rows only, each row a date in the instrument voice, a title, and a one-line note, hairline-separated:

- Sep 2026 — Financial-services hackathon — 2nd place, as an outside participant.
- Jul 2026 — Harbourline Systems (fictional) — Technical lead and AI systems engineer, since July 2026.
- Jan 2026 — Northgate Advisory (fictional) — AI and data consultant, January to July 2026.

A closing link "The full background" follows. Resist expanding this into a full CV; the restraint is the point. Dates use the instrument voice; titles use the text voice; notes use secondary ink.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is written as "not recorded" — do not invent milliseconds for it.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Nav and text links, hover/focus | Colour brightens from secondary to full ink | 180ms | cubic-bezier(0.16, 1, 0.3, 1) | rendered + stylesheet |
| Underlined action links, hover/focus | text-underline-offset grows (to about 0.4em on plain links, about 0.28em on chapter actions) | 180ms | cubic-bezier(0.16, 1, 0.3, 1) | rendered + stylesheet |
| Nav link underline | Background-size grows 0 → 100% width, 1px tall | 200ms | cubic-bezier(0.16, 1, 0.3, 1) | rendered + stylesheet |
| Case-study thumbnail, hover/focus | Opacity to full; scale to 1.035 | opacity 300ms; transform 900ms | opacity linear; transform cubic-bezier(0.16, 1, 0.3, 1) | rendered + stylesheet |
| Case-study title, hover/focus | Underline appears | not recorded as a separate transition | — | stylesheet state only |
| Copy-email button, hover | Background and text colour swap (ink ground, dark text) | 160ms | cubic-bezier(0.16, 1, 0.3, 1) | rendered + stylesheet |
| Header, scene takeover | Opacity fade with visibility toggle | 400ms | linear | stylesheet |
| Chapter/scene imagery entering | Opacity fade paired with slow transform settle | opacity 300ms; transform 900ms | opacity linear; transform cubic-bezier(0.16, 1, 0.3, 1) | rendered |
| Intro veil pseudo-element | Becomes hidden after a delay (loader-style artifact; do not replicate as content motion) | 0ms after 3000ms delay | linear | rendered |
| Progress hairline fill | Horizontal scaleX fill | 4500ms in one measured keyframe rule; scroll linkage not recorded | linear | stylesheet |
| Navigation indicator grow | scaleX 0 → 0.9 | 3000ms | cubic-bezier(0.16, 1, 0.3, 1) | stylesheet |
| Generic fade-in utility | Opacity from 0, delayed | 450ms after 500ms delay | linear | stylesheet |
| Loader drift (artifact) | translateX −2.5px → 2.5px, alternating | 6000ms, infinite alternate | ease-in-out | stylesheet |
| Loader ring expand (artifact) | Scale 0.04 → 1 with fade-out; second ring to 0.62, delayed 220ms | 1600ms | cubic-bezier(0.2, 0.7, 0.3, 1) | stylesheet |
| Page/view transition clip reveal | Polygon clip-path sweep, forwards | 700ms | cubic-bezier(0.7, 0, 0.2, 1) | script literal |
| Copy feedback ("Copied") | Label state holds, then resets | holds 1600ms on success | — | script literal |
| Scroll-linked chapter/parallax movement | Scene chapters change on scroll; exact mapping | not recorded | not recorded | observed behaviour only |
| Inject-error panel sequence | Panels appear after button press | not recorded | not recorded | observed behaviour only |
| Reduced motion | All animation and transition removed | 0ms | — | stylesheet |

Implementation notes: the single shared easing cubic-bezier(0.16, 1, 0.3, 1) is the page's signature — a fast start with a long, soft landing — and should be defined once as a token and reused for every interactive transition above. Loader rows are documented so you can recognise and exclude them; the finished page should not show a decorative loader at all. If a scene placeholder needs an entrance, use the 300ms/900ms opacity/transform pair and nothing stronger.

## §9 Contact ending and footer

The final chapter returns to a scene: placeholder "the machine far out on the sea, low sun to its left, a cape on the right", full height minus the footer band, content anchored to the bottom. Headline in the display voice: "Let's talk." Then the email address as a large underlined mail link, `hello@maren-voss.example`, beside a pill-shaped "Copy" button. Pressing Copy writes the address to the clipboard, swaps the button label to "Copied" for about 1600ms, and announces the change politely; if clipboard access fails, the label must say so honestly rather than claiming success.

Below, a row of quiet text links: "Write" (mailto), "The full background", "Professional profile" and "Public code", the last two pointing at `https://profile.maren-voss.example/` and `https://code.maren-voss.example/` respectively. A small-print line in tertiary ink sets expectations about the case studies: "The schematics are reconstructions with fictitious data; the retained passages stay with the clients." The footer proper is a single hairline-separated band with the copyright line repeated and the email address once more in the instrument voice. No social icon row, no back-to-top button, no sitemap columns.

## Responsive

The reference layout was verified in two rendered passes: desktop at 1440×900 and mobile at 390×844, both completing with the same chapter order and no horizontal overflow. Page height grows on mobile (roughly 8.6k px versus 8.2k px on desktop in the reference) because copy columns widen to the full gutter width and scenes crop rather than shrink.

Breakpoints to implement, from the measured stylesheet: at or below 860px the header wraps and nav gaps tighten; at or below 720px chapter copy takes the full width over a stronger veil, the name stacks into two lines, and case-study thumbnails become small (about 132px wide) beside their text instead of above it; at or below 600px metadata rows wrap; at or below 340px type floors are protected so nothing clips. Aspect-ratio rules matter as much as width: in portrait (max-aspect-ratio 1/1) scene placeholders use a portrait crop with the subject higher in frame, and short landscape screens (max-height around 520px) compress chapter minimum heights so headlines never collide with the header. Coarse-pointer devices get larger tap targets on nav and card links; hover-only treatments (thumbnail scale, underline growth) must not be required to understand or operate anything on touch.

The name's fluid size is capped by viewport height as well as width, so on a short wide window it shrinks instead of pushing the role line off-screen. Test at 1440×900, 390×844, a portrait tablet size, and a short landscape window; in all four, every chapter headline, eyebrow and paragraph must be fully visible without overlap.

## What does not exist

- No cookie or consent banner, and no element that imitates one.
- No pricing, plans, testimonials, client logo wall, awards strip, or statistics counters.
- No blog index, article cards, newsletter form, or comment section.
- No contact form — email and copy-button only.
- No chat widget, help bubble, or back-to-top button.
- No carousel, slider controls, autoplay video, or background music.
- No light mode toggle; the page is dark throughout. The only display toggle is "Turn off animation".
- No real photography, real logos, real people, or real organisation names anywhere, including in placeholder captions and alt text.
- No footer sitemap, social icon row, or legal link farm beyond the single copyright line.

## Build

Build a single HTML page with embedded or adjacent CSS and a small amount of vanilla JavaScript. Structure it semantically: skip link, header with nav, main containing the scene chapters as labelled sections, the case-study and background blocks, the contact ending, and a footer. Use CSS custom properties for the seven palette tokens, the shared easing token, and the fluid gutter, defined once at the root.

Scene placeholders are boxes with a subtle gradient in the background family, a 1px hairline border in low-opacity ink, and a centred caption in the instrument voice describing the intended scene. Layer chapters reuse one component with a signal-colour modifier. The inject-error sequence and copy-email feedback are the only required JavaScript behaviours, plus the animation toggle and, optionally, an intersection-observer that adds an "in view" class to chapters to trigger the measured 300ms/900ms entrance pair. Keep script small and dependency-free; the page must read correctly with JavaScript disabled, with the inject-error panels simply shown in their final state or hidden behind a noscript note.

Fonts: use system sans stacks chosen to match the three voices (condensed heavy for display via font-stretch/weight where available, neutral sans for text, technical grotesque for instrument labels). Do not load proprietary font files and do not name commercial typefaces in code comments.

## Verify

Before calling the build done, check each of the following and fix any failure:

1. Scroll the full page at 1440×900 and 390×844: hero, four layers in pink/amber/blue/green order, proof with working inject button, five-study index, five cards, three-row background, contact ending — in that order, no overlaps, no horizontal scrollbar.
2. Tab through the page: skip link appears first, then animation toggle, nav, chapter actions, inject button, index rows, cards, email, copy button, footer links — every stop visibly focused.
3. Hover and focus each link type and confirm the measured timings from §8A (180ms colour/underline-offset, 200ms nav underline growth, 160ms copy button, 300ms/900ms thumbnail pair) with the shared easing.
4. Press "Inject this error": proposal panel then coral verdict panel appear, are announced, and reset cleanly. Press "Copy": label shows "Copied" for about 1600ms, or an honest failure message.
5. Enable reduced motion in the OS or browser, and separately use the "Turn off animation" toggle: all transitions and animations stop, content remains fully readable.
6. Search the finished files for any real person's name, real domain, or non-`.example` email/link; there must be none. Confirm only the seven palette hex values appear as flat colours.
7. Disable JavaScript and reload: the argument of the page — layers, proof claim, five studies, background, email — is still completely readable.
