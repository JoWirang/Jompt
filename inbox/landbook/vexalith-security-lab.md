---
title: Vexalith Security Lab
sourceUrl: https://bynar.io/
siteType: Tech & SaaS
author: tole
tags: security, ai, dark, saas, research
---

# Vexalith Security Lab

## Role

You are a front-end developer building a single-page marketing site for a fictional autonomous security research lab. Work only from this specification. Every company name, product name, person, statistic, disclosure, and sentence below is invented for this build; do not substitute real companies, real vulnerabilities, real logos, or real photography. Wherever media or product UI is mentioned, render a labelled placeholder panel with the exact label given, sized and positioned as described, so the layout reads correctly before any real asset exists. The signature device of the page is a character-scramble headline treatment: headline letters flicker through random glyphs and settle into the final sentence, like a terminal decoding a signal. Reproduce that behaviour, not any real copy.

## Goal

Recreate the feel of a near-black, terminal-flavoured security-lab homepage: a dark blue-black ground, pale lavender-white type, one electric blue accent, small red and green status colours, oversized tight headlines that decode themselves character by character, mono-spaced micro-labels, numbered capability rows, a triage-console placeholder panel with severity scores, a disclosure ledger, four proof statistics, a long-form vision statement, two research article cards, and a closing call to action above a dense legal footer. A visitor should understand within one screen that this lab finds, proves, and fixes exploitable flaws autonomously, then scroll through what it does, who it is built for, what it has disclosed, and why it exists.

## Rules

- One page, no routing. Anchor links scroll within the page; placeholder links point to `https://vexalith.example/` paths or `#` anchors only.
- The only email address anywhere is `briefings@vexalith.example`.
- No cookie banner, no consent dialog, no chat widget, no newsletter modal, no pop-up of any kind.
- No real brand names, product names, font names, vulnerability identifiers, or asset file names. Type is specified by character only. All disclosure entries, scores, and statistics below are invented placeholders.
- All imagery and product UI are labelled placeholder panels; never hotlink stock, screenshots, or generate pseudo-photographs.
- Motion timings come only from the motion table in §8A. Anything marked "not recorded" must be implemented with a sensible default and must not be presented as measured.
- Keep the palette to the seven measured colours in §1. Do not introduce extra hues for decoration; red and green appear only as small status and severity signals.
- Respect reduced-motion preferences: with `prefers-reduced-motion`, disable the scramble effect, reveals, and looping motion, and show every headline in its final settled state immediately.

# Replica Specification

## §1 Palette and type

Measured palette, seven hex values maximum, used exactly as written:

- Ground near-black `#0b0c0e` — the page ground from hero to footer; the whole page lives on this blue-black field.
- Panel charcoal `#141516` — raised cards, console panels, article cards, and the footer band, one step lighter than the ground.
- Pale lavender-white `#edefff` — primary headline and body text on the dark ground, and the fill of the primary call-to-action button with dark text on top.
- Electric blue `#455eff` — the single accent: links, active states, focus rings, small markers, chart and console highlights, and a translucent wash of the same blue behind highlighted rows.
- Signal red `#b42525` — severity and critical-status signals only: critical badges, high scores, alert dots, with a translucent wash behind critical rows.
- Signal green `#34d399` — validated, fixed, and safe-status signals only: check marks, remediated badges, positive deltas, with a translucent wash behind safe rows.
- Mid grey `#d9d9d9` — secondary text, captions, hairline-adjacent labels, and muted metadata on dark grounds.

Pure white and pure black also occur in the measured system and are described in words only: white for the brightest text moments and icon strokes, black for text on pale button fills and the deepest shadow areas. Hairlines are white at roughly five to ten percent opacity. Secondary text is the pale colour at roughly fifty to seventy percent opacity. The hero carries a very subtle radial blue glow behind the headline, built from the electric blue at low opacity, never a separate hue.

Type is specified by character, not by name:

- Display: a neutral grotesque sans with tight apertures, used light-to-regular for the huge decoding headlines with tight letter-spacing (measured between -0.03em and -0.05em) and line height near 1.0. Headlines are sentence case, never all-caps, and set large enough to wrap into two or three stacked lines. Measured display sizes step through roughly 40px, 52px, 56px, 64px, 80px, and 100px across breakpoints and section ranks.
- Body: the same grotesque family at regular weight, measured around 16px to 20px for paragraphs with line height near 1.4, and 26px to 32px for large lead paragraphs and numbered-row titles.
- Labels and data: a mono-spaced face for eyebrow labels, section numbers, severity scores, console readouts, and footer microcopy, small (measured around 10px to 12px), often uppercase with slight positive letter-spacing, sometimes lowercase for terminal flavour.
- Buttons and links: the grotesque sans at small sizes, medium weight, lowercase for the primary call to action ("get started", "request briefing"), sentence case for navigation.

Geometry: spacing follows a compact scale (measured steps include 4px, 6px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 80px, and 120px for section padding). Corner radii are restrained: small radii on chips and badges, around 20px on large cards and console panels, and fully rounded pill shapes on the primary buttons. Hairline rules in white at low opacity separate numbered rows and ledger entries. Content sits in a wide container with generous side margins on desktop; sections breathe with deep vertical padding rather than dense stacking.

## §2 Header navigation

A slim header sits at the top of the dark ground, transparent over the hero. Left: the wordmark "Vexalith" in pale text with a small geometric mark placeholder labelled "logo mark". Centre or right: text links in small lowercase/sentence case — "our approach", "Solutions", "Research", "Disclosures", "Contact" — in muted pale, brightening to full pale on hover with the measured 120ms linear background/colour transition from §8A. Far right: a pill-shaped primary button "get started" in pale fill with dark text. The header repeats identically at every breakpoint in the source structure; on narrow screens the link row collapses behind a menu control (exact open/close timing not recorded — implement a simple fade/slide and do not present it as measured). No search field, no language switcher, no announcement bar.

## §3 Hero — the decoding headline

The hero fills roughly the first viewport on the near-black ground with the subtle blue radial glow. Layout, top to bottom inside the wide container:

- The headline, huge and left-aligned, wrapping to about three lines: "Security that moves at the speed of emerging threats." Each character begins as a random glyph (letters, digits, symbols such as `$`, `#`, `%`, `&`, `@`) and scrambles through several random replacements before settling into its final letter, staggered so the sentence decodes left to right like a terminal resolving a signal. Spaces stay spaces. The settled headline is plain pale text; during scrambling the glyphs keep the same colour and size so the line never reflows — use a fixed character cell behaviour or reserve each character's final width.
- A supporting paragraph in muted pale, moderate measure: "Continuously discovering, validating, and remediating exploitable risk across your infrastructure, applications, and software supply chain."
- A pill primary button "get started" linking to the contact anchor, pale fill, dark lowercase text, with a subtle hover state (timing in §8A where recorded).

Behind or beside the copy sits a wide, dark, abstract placeholder panel labelled "hero visual — abstract network field" at a 2880×1600 proportion, very low contrast against the ground so type stays dominant. Do not draw a literal shield, lock, or hacker cliché; the mood is quiet, precise, and laboratory-like.

## §4 What it actually does

An eyebrow label in mono lowercase: "what vexalith actually does". Then a second decoding headline, same scramble treatment, two lines: "Find the risks that actually matter. We find and confirm exploitability autonomously, at scale, before attackers do." Below, a pill "get started" button repeats. Then a third decoding headline: "Complete vulnerability lifecycle. Automated from detection to fix."

Under the headlines, three product cards in a row on desktop, stacked on mobile. Each card is a charcoal panel with a small square icon placeholder, a product name in pale, a category suffix in muted text, and one line of description:

- "Atlas — AppSec": "Understand all your software. We detect unknown vulnerabilities in packages, containers, firmware, and vendor binaries, with or without source access."
- "Foresight — CTEM": "Continuous threat exposure management that ranks what is reachable, not just what is flagged."
- "Remedy — Risk Mitigation": "Automated patches and detection rules for the flaws you can fix and the ones you cannot."

A fourth sector tag, "Media & Entertainment", appears as a small chip near the cards, hinting at industry variants. Cards lift or brighten slightly on hover; use §8A timings where recorded, otherwise a sensible default labelled not recorded.

## §5 Numbered capability rows 01–06

Six numbered rows separated by hairlines, each row: a mono number ("01" to "06") in muted text, a title in large pale type (around 26px–32px), and a short paragraph in muted pale. On desktop the number sits left, title and paragraph share the row; on mobile they stack.

- 01 "Control your risk exposure" — "Move from trusting vendors to verifying security yourself. Find critical flaws in software dependencies before vendors acknowledge them or attackers weaponise them."
- 02 "Focus on what's actually exploitable" — "Every finding is verified through exploitability analysis. Not every flagged issue is reachable in your environment — we show you which ones are."
- 03 "Vexalith in action" — "Container scan: 300 issues flagged. Vexalith validated: 7 exploitable. Your team saves weeks and fixes what matters." This row includes a small console placeholder panel labelled "validation console" showing the two numbers as a before/after readout, red for flagged, green for validated.
- 04 "Automated patches for what you control" — "Automated patching for open-source vulnerabilities, from exploitability confirmation to deployed fix with no manual intervention."
- 05 "Advanced defence for what you can't patch" — "For closed-source software you can't patch, we generate exploitability-based detection rules. Protection before vendors respond — autonomous and immediate."
- 06 (closing row, no title) — a decoding headline instead: "Built for the sectors where software failure is not an option."

Rows reveal on scroll as they enter the viewport; the reveal behaviour and timing are in §8A where recorded.

## §6 Sectors and triage console

A lead paragraph in large pale type: "Vexalith is built for regulated, high-stakes environments where a missed vulnerability isn't just technical debt — it's a procurement event, a regulatory filing, or a front-page story."

Below, a row of sector chips in mono uppercase: "Aerospace & Defence", "Critical Infrastructure", "Energy", "Telecommunications", "Financial Services", "Government & Defence", "Media & Entertainment".

Beside or beneath the chips, a large charcoal console placeholder panel labelled "triage console" containing invented readout rows in mono type:

- Header line: "Triage complete — 2 critical & 244 low-priority findings filtered. Ranked by exploitability and attack path."
- A big number "246" with label "findings triaged".
- Rows: "Heap buffer overflow — 9.8" with a red critical badge; "Use-after-free — 9.1" with a red badge; "Coverage 68%"; "Risk score 8.2"; a mono footnote line "0x4F2A91 · heap_alloc · remote trigger confirmed" in muted text with the final phrase in green.

The console is a static placeholder composition, not a live dashboard: no charts library, no real data, no interactive filters.

## §7 Disclosure ledger and proof statistics

A decoding headline: "Discovered vulnerabilities in open-source software our clients depend on." Then a ledger table of five invented disclosure rows, hairline-separated, each row: a mono identifier placeholder (format "VXL-2026-00001"), a short invented title, and a severity score right-aligned in mono, coloured red for 9.0 and above, pale below:

- VXL-2026-00001 — "Desktop screen-sharing pre-auth remote code execution" — 10.0
- VXL-2026-00002 — "Remote desktop gateway authentication bypass" — 9.3
- VXL-2026-00003 — "Kernel out-of-bounds read in network subsystem" — 9.1
- VXL-2026-00004 — "Desktop screen-sharing post-auth remote code execution" — 8.0
- VXL-2026-00005 — "Kernel page-cache overflow in filesystem layer" — 7.8

These identifiers and titles are fictional placeholders; never replace them with real vulnerability IDs or real product names.

Below the ledger, four proof statistics in a row (2×2 on mobile), each a huge pale number with a mono label beneath:

- "< 30min" — "From detection to exploitability proof"
- "90%" — "Noise reduction. Focus on what is exploitable, not just flagged"
- "50x" — "Cost reduction vs manual security research"
- "100%" — "Dependencies validated. Every package scanned before install"

## §8 Vision, research, and closing call to action

An eyebrow "our vision", then a headline in plain (non-scrambling) large type: "This is a long-term mission. We're early." Followed by three muted paragraphs:

"Organisations depend on software they don't fully understand — applications, dependencies, third-party components, firmware, and compiled binaries. Every one of them can introduce risk, yet security teams are forced to make critical decisions with incomplete information."

"We are building toward a world where software can be continuously analysed, understood, validated, and secured autonomously — where vulnerabilities are identified before they become incidents, exploitable risks are separated from noise, compromised dependencies are caught before they enter production, and remediation happens at the speed of emerging threats."

"We believe every piece of software should be measurable, verifiable, and continuously monitored throughout its lifecycle — not just the source code teams write, but the software they run, consume, and depend on. We started where the problem was hardest: understanding software beyond the source code itself. From there, we expanded our mission to build the autonomous security layer for the software ecosystem."

A signature block: a small square portrait placeholder labelled "founder portrait", then "Mara Ellison" and "Co-founder & CEO" in muted text. This person is invented.

Then an "articles" eyebrow and headline "Our research lab regularly shares its findings." Two article cards, charcoal panels with a 1672×941-proportion image placeholder each:

- Card one, image label "article cover — bucket": title "A Bucket Full of Dreams", summary "Analysing exploitability and impact of a fictional cloud-storage flaw.", byline "j. marlowe · Dec 2, 2026".
- Card two, image label "article cover — shell": title "Shell2Proof: Finding What Matters in a Sea of Vulnerabilities", summary "How the lab cuts through vulnerability noise, identifies affected container images, validates exploitability signals, and prioritises remediation.", byline "R. Okafor · Oct 22, 2026".

Closing section: a final decoding headline "Start looking at your software critically." with a pill button "request briefing" beneath it, linking to `https://vexalith.example/contact`.

Footer: a dense multi-column band on charcoal. Columns: "Product" (Our Approach, Solutions), "Company" (About, Research, Disclosures), "Help" (Contact us, Privacy Policy, Cookie Policy, Vulnerability Disclosure Policy), plus two social text links labelled "social" and "professional network" pointing to `https://vexalith.example/` paths. Bottom line in mono microcopy: "VEXALITH LABS · 12 MERIDIAN SQUARE, EXAMPLE CITY · VAT-00000000000 · all rights reserved 2026". All footer links are placeholders on the example domain.

## §8A Motion

Evidence hierarchy: CDP capture first, then measured CSS, then JS literals, then live observation. Desktop capture (1440×900) recorded 1,013 started animations; 2 consent-banner transitions (transform and opacity, 400ms ease) are excluded from evidence and the banner itself is never replicated, leaving 1,011 genuine started animations. The mobile pass (390×844) did not complete — the capture timed out after the desktop pass — so mobile motion is not recorded and must not be presented as measured; reuse the desktop timings at small widths as a sensible default. No click or gate targets were actuated during capture, and no consent control was clicked.

| Behaviour | Trigger | Duration | Easing | Evidence |
|---|---|---|---|---|
| Character-cell background flicker behind the scrambling headline glyphs | Headline decode on load and on scroll into view | 120ms | linear | CDP: 892 started background-color transitions on character cells; also the only transition in measured CSS (`background-color 120ms linear`) |
| Link and navigation colour change | Hover over text links | 400ms | cubic-bezier(0.44, 0, 0.56, 1) | CDP: 94 started color transitions on anchor elements |
| Entrance reveal of hero and section elements (fade/rise) | Load and scroll into view | 600ms | cubic-bezier(0.6, 0, 0.05, 1) | CDP: 20 started WebAnimations, two of them with a 300ms delay (staggered hero entrance) |
| Secondary entrance reveal of smaller blocks | Scroll into view | 450ms | cubic-bezier(0.6, 0, 0.05, 1) | CDP: 4 started WebAnimations |
| Slow ambient hero drift (background glow / field movement) | Continuous after load | 10000ms | linear | CDP: 1 started WebAnimation on the hero container |
| Headline character scramble itself (glyph replacement cadence and per-character stagger) | Load and scroll into view | not recorded | not recorded | Observed live in the rendered headline text; no per-glyph timing was captured — implement a left-to-right decode over roughly the 600ms entrance window as a default, not as a measurement |
| Card hover lift/brighten | Hover | not recorded | not recorded | Hover targets were exercised (47) but no distinct card transform timing was isolated; use the 400ms link easing as a default |
| Mobile menu open/close | Tap menu control | not recorded | not recorded | Mobile capture did not complete |
| Page-to-page transition | Navigation | not recorded | not recorded | A 900ms duration with cubic-bezier(0.6, 0, 0.05, 1) appears as a JS literal in the site's own script bundle (lower evidence, not CDP-observed); this is a one-page build, so do not implement routing transitions |

Implementation notes: the 120ms linear cell flicker and the glyph scramble run together — each character cell flashes its background as its glyph changes, then settles. Reveals use the 600ms cubic-bezier(0.6, 0, 0.05, 1) curve with the hero pair delayed 300ms; do not substitute generic ease-out curves for these measured values. The 10000ms linear ambient drift is a single slow pass, not a fast loop; keep it subtle enough that text contrast never drops. Under `prefers-reduced-motion`, all of the above are disabled and content appears in its final state.

## Responsive behaviour

Measured breakpoints are 1199px and 809px (max-width). Above 1199px: full desktop layout, three product cards in a row, four statistics in a row, numbered rows in multi-column form, display type at its largest steps. Between 810px and 1199px: cards and statistics wrap to fewer columns, headline sizes step down through the measured scale, side margins narrow. At 809px and below: single-column stacking throughout, header links collapse behind a menu control, product cards and article cards stack full-width, statistics become 2×2, the triage console and ledger rows compress with scores staying right-aligned, and display headlines wrap to more, shorter lines while keeping the scramble treatment. Exact per-breakpoint pixel values beyond the measured size steps above were not all recorded; implement fluid clamping between the measured steps and do not present interpolated values as measured. Touch targets for buttons and links stay at least 44px tall on mobile.

## What does not exist

- No pricing table, no plan comparison, no checkout, no sign-up form, no login.
- No customer logo wall, no testimonial carousel, no star ratings.
- No live dashboard, no interactive charts, no search, no filtering of the disclosure ledger.
- No blog index beyond the two article cards, no newsletter field, no comment section.
- No cookie banner, consent dialog, chat widget, or pop-up of any kind.
- No light mode or theme toggle; the page is dark from top to bottom.
- No video, no audio, no autoplaying media; all visuals are labelled placeholders.

## Build order

1. Set the dark ground, container, spacing scale, and the seven-colour palette as design tokens.
2. Build the header with wordmark, links, and pill call to action, including the mobile menu control.
3. Implement the character-scramble headline component (random glyphs settling left to right, no reflow, reduced-motion shows final text instantly) and use it for the hero and every decoding headline.
4. Build the hero, the "what it does" section with three product cards, and the six numbered rows.
5. Build the sectors chips and triage console placeholder, then the disclosure ledger and four statistics.
6. Build vision, founder signature, two article cards, closing call to action, and the dense footer.
7. Wire scroll reveals and hover states using only the §8A timings; mark anything else as a sensible default.
8. Apply the 1199px and 809px breakpoints and verify single-column stacking, 2×2 statistics, and headline wrapping at 390px width.

## Verify

- Palette audit: exactly the seven hex values from §1 appear in the code; white and black are the only other colours, used as described.
- No real brand, product, person, vulnerability identifier, or font name appears anywhere; every link points to the example domain or an in-page anchor, and the only email is the example address given.
- Scramble headlines settle into the exact final sentences, never reflow while scrambling, and appear settled immediately under reduced-motion.
- Numbered rows run 01–06 in order; ledger scores read 10.0, 9.3, 9.1, 8.0, 7.8; statistics read "< 30min", "90%", "50x", "100%".
- At 1440px, 1024px, and 390px widths there is no horizontal scroll, no overlapping text, and the console and ledger remain legible.
- Motion audit: every duration and easing in code matches §8A or is commented as a not-recorded default; no invented millisecond values are presented as measured.
- No cookie banner, modal, chat widget, or pop-up exists in the build.
