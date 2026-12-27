---
title: Commonroom Company Memory
sourceUrl: https://agentwork.com/
siteType: Tech & SaaS
author: tole
tags: company-memory, ai-workspace, warm-minimal, saas-landing, orange-accent
---

# Commonroom Company Memory

## Role

You are a front-end developer building a one-page marketing site for Commonroom, a fictional "company memory" platform: a shared knowledge layer that connects a team's existing tools, resolves conflicting facts, and coordinates follow-up work between people and their AI assistants. The page is a calm, text-led product story, not a dashboard and not a pricing page. In order it contains: a slim top bar with a wordmark and a few text links; a large hero statement with two calls to action; a three-part problem statement; a "How it works" trio (Connect, Remember, Act); a strip about keeping familiar AI tools; a sequence of six capability chapters, each pairing a short headline and paragraph with a labelled placeholder product panel; a privacy section about shared versus private knowledge with a generic integration list; a trust and governance section with three compliance rows; an eight-question accordion; a closing call to action; and a multi-column footer. That is the whole page.

The tone is plain-spoken and confident. Sentences are short, claims are concrete, and the argument builds step by step: individuals have AI help, the company as a whole does not, and a shared memory closes that gap. Keep that argumentative rhythm. Do not add testimonials, customer logos, pricing tables, statistics bands, newsletter forms, chat widgets, or a blog index; none of those belong on this page. Every product visual is a labelled placeholder panel built from boxes, lines, and small generic labels — never a screenshot, never embedded media, never a real third-party logo.

## Goal

One self-contained page on a warm off-white ground with near-black warm ink, muted warm-grey secondary text, hairline warm borders, and a single saturated orange accent used sparingly for emphasis, small markers, and the primary action. The layout is a centred reading column with generous vertical breathing room; headlines are large, tight, and set in a neutral humanist sans with slightly softened letterforms, while body copy stays at a comfortable reading size with relaxed leading. Cards and panels use a modest corner radius (around ten pixels) and flat fills a shade deeper than the ground rather than drop shadows. Motion is quiet and functional: short ease-out fades and small rises on interactive elements, an accordion that opens smoothly, a gentle shimmer on a cited-answer placeholder, and a small message-reveal in the conversation mock. Nothing bounces, spins decoratively, parallaxes, or auto-plays. Where a duration is not recorded in §8A, do not invent one; the element simply rests settled. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, product name, and copy written in this prompt. Do not substitute real company names, real product names, real integration brands, or real contact details anywhere. Integrations are described generically ("team chat", "docs", "tickets", "CRM") with placeholder tiles.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and focus rings; derive tints only by layering those colours at reduced opacity.
- Type is described by character only. Do not name or load any proprietary font; use a generic humanist sans stack for everything, with a generic monospace stack reserved for tiny labels, timestamps, and citation markers inside placeholder panels.
- Motion must follow §8A, whose timings come from rendered capture first, then measured stylesheet values, then script values. Anything not listed there is not recorded and must rest settled — no invented reveals, slides, parallax, or counters.
- Respect reduced-motion preferences: when reduced motion is requested, show everything settled at once, with the accordion opening instantly and no shimmer or reveal animation.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@commonroom.example and demo or sign-up actions point to .example addresses.
- Do not include any cookie banner, consent dialog, privacy pop-up, or tracking notice of any kind.
- Placeholder panels must be clearly labelled as placeholders in small muted text, and must contain only generic sample content invented for this prompt (fictional people, fictional messages, fictional documents).
- Keep the page to a single column flow with the section order given below; do not reorder, merge, or drop sections, and do not add a second page.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used for everything on the page:

- Page ground, warm paper white: #fdfdfc
- Panel fill, one step deeper: #f9f9f8
- Raised / inset fill and hover wash: #f1f0ef
- Hairline border and divider: #dad9d6
- Secondary text, captions, muted labels: #63635e
- Primary ink, headlines, primary button fill: #21201c
- Accent orange, markers and emphasis only: #ff6a00

The ground is never pure white and the ink is never pure black; both lean warm, which is what gives the page its paper-like calm. The orange is a signal colour, not a wash: small dots, the active marker in the how-it-works trio, a short underline or keyword highlight, and at most one filled element per viewport. Primary buttons are ink-filled with paper-white text; secondary actions are plain text links or hairline-outlined pills. Placeholder panels sit on the panel fill with a hairline border and a corner radius of about ten pixels; inner rows use the inset fill. Focus states use a two-pixel outline in the accent at reduced opacity, offset from the element.

Type character: a neutral humanist sans with open apertures, even stroke weight, and slightly rounded terminals — friendly rather than geometric, with no condensed or display flavour. Weights run from regular body text through a medium weight for labels and links to a semibold for headlines; there is no heavy black weight anywhere. The hero headline is very large (roughly three to four times body size on desktop), tightly leaded, with slightly tightened letter spacing, and it breaks into two deliberate lines. Section headlines are about half the hero size, still tight. Body copy is around sixteen to eighteen pixels with leading near one-and-a-half. Small labels, eyebrows, and panel captions drop to twelve to fourteen pixels, sometimes in the generic monospace for timestamps and citation chips. Links are ink-coloured and distinguished by weight or underline rather than colour, except where the orange accent marks the single most important action in a section.

## §2 Top bar

A slim, quiet header at the very top of the page, on the same paper ground with a hairline divider beneath it once content scrolls under it. On the left, the wordmark "Commonroom" in semibold ink with a small orange square or dot as its only graphic mark. On the right, a short row of plain text links: "Book a demo", "Create account", "Pricing", and "Blog", separated by generous spacing, set at small-to-body size in medium weight. There is no mega-menu, no search field, and no filled button competing with the hero; at most, "Book a demo" may carry a hairline pill outline. The bar stays visually flat — no shadow, no blur panel, no colour change. On narrow screens the link row collapses to the wordmark plus a menu button; pressing it opens a bottom drawer sheet (rounded, inset from the screen edges, over a dimmed backdrop) containing the same links stacked, sliding up per §8A. The bar itself stays one line tall.

## §3 Hero

The hero is a centred statement block with large top padding. The headline reads, in two lines: "Your employees have AI." then "Your company doesn't." — set at the largest size on the page, semibold, tight leading, ink coloured, with no gradient text and no highlighted word. Beneath it, a two-to-three-line supporting paragraph in muted ink at reading size, centred, with a measure noticeably narrower than the headline: "Commonroom is a company memory that turns your tools into one shared understanding, so your team and their AI assistants stop repeating questions, redoing work, and acting on outdated facts." Below the paragraph, the two calls to action sit side by side: a filled ink pill "Book a demo" with paper-white text, and a plain text link "Create account" with a small arrow or underline. There is no hero image, no product screenshot, no logo wall, and no scroll indicator; the whitespace below the actions is part of the design and should feel unhurried before the next section begins.

## §4 Problem statement

Three short statements stacked with generous spacing, each a section-scale headline line, forming a small argument. First: "AI is helping your people move faster." Second, longer and wrapping to two lines: "But your AI acts on missing context and conflicting facts. Now the mistakes move faster, too." Third, the resolution: "Commonroom gives your people and AI a shared company memory and coordinates the work between them." The three lines are left-aligned within the reading column or centred as a group — pick one alignment and hold it — and they are separated by whitespace rather than rules or numbers. No icons, no cards, no supporting paragraphs; the section is typography only, and its restraint is what makes the claim land. The word "shared" in the third line may carry the orange accent as the single coloured word in the section.

## §5 How it works

A section headed "How it works" in the section headline size, followed by three equal columns on desktop (stacked on mobile), each with a small numbered or dotted marker, a one-word title in semibold, and two lines of muted body copy. The three steps, in order: "Connect — Bring existing information from across the business into Commonroom."; "Remember — Commonroom turns information from your tools into a shared memory of your business."; "Act — Use company memory to resolve conflicting information, share context with the people who need it, and coordinate work across teams." Columns are separated by whitespace and, optionally, a hairline top border per column; they are not boxed cards and carry no icons beyond a small orange dot or numeral. Keep the three titles visually identical in weight and size so the sequence reads as one mechanism with three phases.

## §6 Keep your tools strip

A compact band headed "Keep using the AI tools you know", with one supporting line: "Connect them to Commonroom to find answers across your team's tools, without switching apps." Beneath or beside the text, a row of small placeholder tiles representing generic assistant surfaces — labelled only with plain generic words like "Chat assistant", "Writing helper", "Code assistant", "Meeting notes", each tile a hairline-bordered rounded rectangle on the panel fill with a small neutral glyph shape (circle, square, triangle) drawn in ink or muted grey. No real logos, no brand colours; the tiles are deliberately anonymous. The band is shorter than the capability chapters and acts as a reassurance pause between the mechanism and the deep dive.

## §7 Capability chapters

Six chapters in fixed order, each pairing a headline, one or two short paragraphs, and a labelled placeholder product panel. Alternate the panel side on desktop if the column width allows; otherwise stack text above panel consistently. The chapters are:

1. "Company memory has work to do" — knowledge is scattered across tools, conversations, and the people who know the details; giving everyone an assistant does not create shared understanding of what was agreed and what happens next. Commonroom builds that understanding, resolves conflicts, brings in the right people, and carries work forward. Panel: a placeholder "memory overview" with generic source rows (chat, docs, tickets, CRM) each showing a small status dot and a muted "synced" label.
2. "Your decisions need more than part of the story" — commitments depend on knowing what was agreed, including the exceptions; answers come with sources that can be checked, not just keyword matches. Panel: a placeholder answer card with two or three citation chips in monospace and a short quoted line, the cited text carrying the gentle shimmer described in §8A.
3. "Catch conflicting information" — the memory checks itself for contradictions, routes them to the right owner, and remembers the resolution. Panel: a placeholder conflict card showing two disagreeing generic facts side by side with a "resolved" marker in orange.
4. "Hand over the responsibility, not just the steps" — describe what you want handled instead of scripting every step; the system remembers where things stand, acts across tools, asks for approval, and returns on a schedule or when something happens. Panel: a placeholder task card with a short checklist, one item awaiting approval with two small buttons, "Approve" and "Edit".
5. "People leave. Their knowledge should stay." — customer history, unwritten processes, and the reasons behind decisions are captured during everyday work and proposed for preservation, with approval and appropriate access. Panel: a placeholder "proposed to remember" card with a generic note and Keep / Discard actions.
6. "Work with the people who know" — colleagues and the memory share one conversation; when information is missing, the person most likely to know is asked, open questions are tracked, and work continues once they reply. Panel: a placeholder conversation thread with two or three generic message bubbles, the newest arriving with the small reveal in §8A, and an "open question" chip.

A seventh, shorter chapter follows in the same rhythm: "Check that practice matches policy (coming soon)" — activity is checked against policies, contracts, and commitments; deviations are flagged and missing evidence requested. Its panel, if shown, is a placeholder checklist with one flagged row; the "(coming soon)" qualifier stays in the headline exactly as written. Throughout the chapters, headlines are section size, paragraphs are muted reading text with a narrow measure, and panels never contain real names, real messages, or real document titles — every label is generic and invented.

## §8 Privacy and integrations

Headed "Shared knowledge for the team. Private knowledge that stays yours." The supporting copy explains two layers: shared sources everyone can see, and private sources each person connects through their own account, with private data never surfacing in someone else's answer and the boundary enforced in code rather than by model judgement. A simple two-column placeholder diagram may show "Shared" and "Private" zones as hairline boxes with generic source rows, the private zone marked with a small lock glyph drawn in ink. Below, a single muted line introduces the integrations, followed by a slow horizontal marquee row of generic placeholder tiles labelled only by category — "Team chat", "Meetings", "Docs", "Spreadsheets", "Slides", "Email", "Code hosting", "CRM", "Support desk", "Project tracker", "Design files", "HR records" — each tile a hairline-bordered rounded panel with a small neutral glyph, drifting steadily per §8A and duplicated seamlessly so the loop never shows a seam or a jump. No brand names and no real logos; the tiles are deliberately anonymous, and the marquee pauses or rests settled under reduced-motion preferences.

## §9 Trust and governance

Headed "Protected by design. Governed by default." Three rows, each with a semibold lead-in, an em dash, and a muted explanation, separated by hairlines: "Data-protection compliant — strict access controls on data synced from connected tools."; "End-to-end encryption (in progress) — data is encrypted in transit today, and integration credentials are never stored in plaintext."; "Security certification (in progress) — working toward independent security and privacy certification." Beneath the rows, a plain text link "Trust center" pointing to a .example address. Keep the honest "(in progress)" qualifiers; do not upgrade them to completed claims, and do not add badges, seals, or certificate graphics.

## §10 Questions accordion

Headed simply "Questions". Eight accordion items, each a full-width row with the question in medium-weight ink on the left and a small chevron or plus marker on the right, separated by hairlines, expanding to a muted paragraph answer. The questions, fictionalised, in order: "We already use an AI assistant. Why add Commonroom?"; "How is this different from enterprise search?"; "What happens when the answer isn't written down anywhere?"; "How long does setup take?"; "Will people see answers they're not supposed to?"; "Can it change things in our tools without asking?"; "Where does our data live?"; "Which tools does it connect to?" Answers are two to four sentences each, in the same plain voice, covering respectively: assistants help one person at a time while memory is shared with sources and permissions; search finds documents including outdated ones while memory checks sources against each other and remembers confirmed answers; it does not guess, it asks the person most likely to know and saves the reply; connecting a tool takes minutes and memory improves as questions are asked; existing access rules are respected so nothing leaks across teams; actions ask for approval by default and admins can lock connectors; hosting region, encryption in transit, no training on customer content, and deletion on request; and a generic category list of connectable tools plus a note that new integrations are added continually. Only one item needs to be open at a time, and the first may start closed; the open/close motion follows §8A.

## §11 Closing call to action

A centred closing block echoing the hero: headline "Your employees have AI. Now your company does too." at section-to-hero size, one supporting line — "Connect your first tools today and start building your company memory." — and the same pair of actions as the hero: filled ink pill "Book a demo" and plain link "Create account", both pointing to .example addresses. No form fields, no email capture, no countdown, no badge. The block sits on the plain ground with generous padding above and below, separated from the footer by a hairline.

## §12 Footer

A multi-column footer on the paper ground, small text, muted ink, hairline top border. Columns, in order: "Guides" (What is a company memory?, AI knowledge bases, Alternatives compared); "Solutions" (Consulting, Agencies, Accounting, Software); "Product" (Sign up, Log in, Pricing, Changelog, Templates); "Company" (Newsroom, Trust Center, Terms & conditions, Privacy policy); "Social" (Professional network, Microblog). All links point to .example addresses. A final baseline row carries a fictional line such as "Commonroom ApS · Copenhagen, Denmark" in muted small text — or omit the city and keep only the fictional company name; either way, no real company name, address, or registration detail appears. The footer is quiet: no giant wordmark, no newsletter box, no back-to-top button.

## §8A Motion Table

Motion was confirmed by rendered capture in both viewports (desktop and mobile), backed by measured stylesheet values. Timings below are the observed ones; anything not listed is not recorded and must rest settled.

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Hero headline words (inline spans) | Fade and settle into place, word by word | 800 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94); delays stagger in 80 ms steps from about 200 ms to 680 ms |
| Page load | Hero supporting paragraph and action row | Fade and settle after the headline | 800 ms | Same easing; delays around 550 ms, 700 ms, and 780 ms |
| Scroll into view | Section blocks, chapter panels, and rows | Gentle fade/rise reveal, once | 800 ms on desktop; 400 ms and 280 ms variants observed on mobile | cubic-bezier(0.25, 0.46, 0.45, 0.94) on desktop; ease-out and cubic-bezier(0.22, 1, 0.36, 1) variants on mobile |
| Scroll into view | Small panel internals (rows, chips, glyphs) | Short fade/settle, sometimes staggered in repeating cycles | 160–300 ms; staggered groups at 280 ms with long cycle delays | ease-out |
| Continuous | Integration marquee row | Steady horizontal drift, seamless loop | 80000 ms per loop | linear, infinite |
| Continuous (in panel) | Company-memory progress indicator | Linear progress fill | Duration set by the panel cycle; not recorded as a fixed value | linear |
| Hover / focus | Text links and nav items | Colour shift toward the accent | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Placeholder tiles and cards | Background and pseudo-element shadow/opacity wash | 150–300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Press | Buttons | Slight scale-down while active | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Tap (mobile) | Menu drawer sheet and backdrop | Sheet slides up from below; backdrop fades in | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click | Accordion item | Height expands/collapses to content | 200 ms | ease-out |
| In panel | Cited-answer text | Soft shimmer sweep across the quoted line | 4000 ms | linear |
| In panel | New conversation message | Fade in with a 4 px rise | 320 ms | cubic-bezier(0.23, 1, 0.32, 1), 420 ms delay |

No parallax, scroll-jacking, page-transition, cursor-following, or auto-playing media motion was observed; those are not recorded and must not be added. Reveal animations run once and leave content fully settled and readable if scripting or animation is unavailable.

## Responsive

Breakpoints follow the measured stylesheet rhythm: small screens below roughly 640 px, then steps near 768 px, 1024 px, and 1280 px, with an extra-wide step near 1536 px that only widens outer margins. The reading column stays centred with side padding that grows from about twenty pixels on phones to forty or more on desktop, and the maximum content width sits in the familiar eleven-hundred-pixel neighbourhood so lines never run full-bleed on wide monitors. The hero headline scales down in steps so its two lines still break deliberately on a phone, never orphaning a single word. The how-it-works trio stacks vertically below the tablet step, each step keeping its marker and title together. Capability chapters stack text above panel on narrow screens, panels stretching to the column width while keeping their internal rows legible; placeholder tiles in the tools strip wrap into two or three rows rather than shrinking. The accordion rows keep full-width tap targets with the marker pinned right. Footer columns wrap from five across to two, then one, with the baseline row last. Nothing is hidden on mobile that carries meaning; the top bar sheds secondary links first, as described in §2, and horizontal scrolling never occurs at any width.

## What does not exist

There is no pricing table, no plan comparison, and no per-seat calculator. There are no customer logos, testimonials, case-study cards, star ratings, or usage statistics. There is no product screenshot, video, animated demo, or embedded media of any kind — placeholder panels only. There is no search box, no chat widget, no newsletter form, and no email capture anywhere on the page. There is no dark-mode toggle, language switcher, or region selector in the visible layout. There are no real integration logos or brand names, no compliance badges or seals, and no social-media icons beyond plain text links. There is no cookie banner or consent dialog. There is no second page, modal, or popover in this build beyond the mobile menu drawer described in §2; every link is an anchor or a .example address that goes nowhere.

## Build

Build one self-contained page with semantic landmarks: header, main with one section per chapter in the order specified, and footer. Use the seven palette values as custom properties and reference them everywhere; do not introduce additional hex values in any rule, inline style, or placeholder drawing. Set type with a generic humanist sans stack and a generic monospace stack for tiny labels; load no external fonts, scripts, stylesheets, or images. Placeholder panels are built from nested boxes, hairlines, dots, and text labels, each carrying a small muted "Placeholder" caption. The accordion is implemented with real buttons, aria-expanded state, and height animation per §8A; the how-it-works markers, citation chips, and status dots are decorative and hidden from assistive technology where they carry no meaning. Interactive elements are keyboard reachable in visual order, focus outlines use the accent at reduced opacity, and the two calls to action are real links to .example addresses. Honour prefers-reduced-motion by disabling the shimmer, message reveal, and accordion transition. The page must work with scripting limited to the accordion and any §8A reveal behaviour; all copy is present in the initial markup.

## Verify

Check the finished page against this specification in order: top bar, hero with its two-line headline and paired actions, three-part problem statement, how-it-works trio, tools strip, six capability chapters plus the coming-soon chapter, privacy section with generic integration line, trust rows with honest in-progress qualifiers, eight-question accordion, closing call to action, and five-column footer. Confirm the palette contains exactly the seven specified hex values and no others, that no real company, product, integration, or person name appears anywhere, that every link is an anchor or ends in .example, and that no cookie or consent element exists. Confirm each placeholder panel is labelled and contains only generic invented content. Exercise the accordion by keyboard and pointer, confirm focus is visible, and confirm reduced-motion rendering shows everything settled. Finally, resize through phone, tablet, and desktop widths and confirm the stacking order, headline line breaks, and absence of horizontal scrolling match the Responsive section.
