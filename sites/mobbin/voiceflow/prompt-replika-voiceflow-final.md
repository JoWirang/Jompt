# BeaconStack West — Conversational AI Agent Platform Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. Rebuild the BeaconStack West landing page (beaconstackwest.example) as a faithful, self-contained replica: same copy, numbers, colours, layout, components and behaviour, without adding, changing or "improving" anything.

## Goal
Recreate the single-page landing for an enterprise conversational AI platform for chat and voice agents, in order: header, hero with a static chat demo, platform, customer proof, Atlas, Build / Autopilot / Routines, security & compliance, and the closing call to action. One serif voice for headlines, one sans for machinery, pill controls, 20px cards, hairline borders, blue only for actions, orange only for decoration.

## Rules
- Copy text verbatim. Do not paraphrase, change capitalisation or punctuation. `AI agents, built like software.` stays as is. `Frustration Frustration rising in returns 4.7× this week` keeps the word twice.
- Do not fix original typos. The phrase `Set up BeaconStack West by following beaconstackwest.example` is copied as is.
- Do not change numbers: `99.95% agent uptime`, `300,000 messages per minute`, `4.7×`, `42 conversations this week, up from 9`, `Read 382 transcripts`, `+6 −2`.
- Add nothing: no stats band (the source has none; numbers are scattered), no extra sections, pages, buttons, forms, pop-ups, cookie banners, newsletters, eyebrow labels, marquees or arrow icons. No `Free to start; Enterprise for private cloud hosting.` note near the closing CTA. Do not label the frustration card as a demo or add a resolved outcome.
- Keep the interaction model: the chat demo and Atlas panel render as static HTML in their final readable state — no typing animation, animated panels, pulsing alerts or day highlight. `Dismiss` / `Approve` are static.
- Keep the architecture: one page. No pricing, product or about pages. The footer was not recorded; show a placeholder marker instead of inventing links.
- Keep elements in place: `99.95%` and `300,000 messages per minute` stay in the last security item; `Read 382 transcripts` stays in the platform panel.
- Headlines use a light weight (300, third-party reported) — never bold.
- Imagery and glass panels were not observed: use CSS stand-ins (white cards with hairline borders).
- No video, audio, image files, external fonts, scripts or network requests. Generic serif, sans-serif and monospace stacks only.
- Visual status: NOT visually verified. All content comes from a text fetch; hex values and type descriptions are third-party reported.

---

# Replica Specification

## §1 Identity
BeaconStack West — beaconstackwest.example — company landing page for an AI / conversational agent builder (enterprise conversational AI platform for chat and voice agents). Observed 22 Nov 2026 by text fetch; the gallery preview video showed `Unable to play media.` English only; light theme, no dark toggle. Gallery tags: `Stats Section, Technology, Light, Glass`.

Palette (third-party reported): canvas `#FFFFFF`; warm bone-grey band `#F5F5F4`; headline ink `#1A1E23`; charcoal `#1F2429`; body slate `#515A63`; signal blue `#397DFF` (primary actions only, 1–2 per viewport); burnt orange `#F55C15` (decorative strokes, badge outlines, icon accents only).

Typography (third-party reported): light-weight serif (300) for headlines and display numbers, humanist sans for body/UI, small mono for captions/labels. Headline 56–72px with tight negative tracking; section heading 36px; body 16px / 1.55. Sentence case. Pills fully rounded (999px); cards 20px radius; hairline borders, no shadows.

## §2 Header
Text wordmark `BeaconStack West` (logo shape not recorded). Nav labels not recorded. Third-party reported: blue pill `Get started` and secondary `Talk to sales`. A blue announcement bar was reported but its content was not recorded — do not build it.

## §3 Hero
Headline: `AI agents, built like software.`
Sub-copy: `One suite for teams to build, test and ship chat and voice agents. Work in the app, from the API, CLI and MCP, or let Atlas do it for you.`
Actions: `Set up BeaconStack West by following beaconstackwest.example` (`Set up BeaconStack West` is the link) and `Or talk to sales`. No other hero CTA; hero imagery not observed.

## §4 Chat demo (hero proof)
Three static conversations:
- `BeaconStack West: Hi Maya, your booking ends today at 3pm. Want to extend it another day?` / `Maya: Oh, good timing. Yes, let's do that.` / `BeaconStack West: Done. You're all set until 3pm tomorrow, everything else stays the same.` / `Maya: Perfect, thank you.`
- `BeaconStack West: Hi Daniel, you're booked in for Thursday at 10am. Does that still work for you?` / `Daniel: Actually, could we make it a bit later?` / `BeaconStack West: Of course. I can move you to 2pm the same day.` / `Daniel: That's better, thanks.`
- `BeaconStack West: Hi Priya, your order is ready early. Want it delivered tomorrow morning?` / `Priya: Oh nice, yes please.` / `BeaconStack West: Done. It'll arrive between 2 and 4, and I'll text you when it's close.` / `Priya: Amazing, thank you.`

## §5 Platform
`The platform` / `Customer support chat and voice agents that deliver operational outcomes.` / `Explore the platform`. Panel: `Build — Atlas Ask in plain language. Atlas builds, tests and improves the agent across the whole app.` / question `Why did refunds escalate more this week?` / steps `Read 382 transcripts` `Edited playbook +6 −2` `Created a test` / answer `Mostly partial refunds. I drafted a playbook change and a test for it.` / `Run test`.

## §6 Customer proof
Heading: `How Roamly is reimagining CX with BeaconStack West`.
1. `The engineering experience was smooth — we could quickly move from a workflow designed by BeaconStack West to one that we owned and could refactor ourselves.` — Evan, Senior Director of Engineering, Roamly
2. `BeaconStack West provides us with massive acceleration, enabling us to experiment without fear... BeaconStack West allowed us to focus on value-adding activities like orchestration and building a robust, generative conversational architecture.` — Andrew Frederson, Chief Operating Officer, Sandvale
3. `BeaconStack West is incredibly user-friendly and has all the elements needed to make organized, collaborative bot designs. I use BeaconStack West all day every day, and it's made my work life a thousand times easier.` — Rachel Whitmore, Conversational AI Designer, Allharbor

## §7 Atlas
`Atlas` / `Your BeaconStack West co-captain to build and improve AI agents.` / `Meet Atlas` / `Atlas builds with your team, then keeps improving the agent while you're away: it reads every conversation, finds what went wrong and brings you the fix to approve.`
Panel: `Build a returns agent for our store.` / `On it. Should refunds over $200 need a person to approve?` / `Yes, anything over $200.` / `Worked for 12s Done. New playbook created and 8 simulations passing, ready for a first test. Run` (final-state text).

## §8 Build / Autopilot / Routines
- `Build — Build with Atlas in the app, from your coding agent over MCP, or in the CLI.`
- Alert card: `Frustration Frustration rising in returns 4.7× this week 42 conversations this week, up from 9 — Dismiss Approve` (static buttons, no demo label, no outcome).
- `Autopilot · Triage — Atlas reviews conversations and brings you the fixes to approve.`
- `Routines — Work Atlas runs on a schedule, like a weekly review of last week's conversations.`
- Strip: `Mon Tue Wed Thu Fri Sat Sun Review conversations Fill knowledge gaps Wrap Grow the test suite` — task-to-day mapping was not recorded; no current-day highlight.

## §9 Security & compliance
Six items: `SOC 2, ISO 27001, GDPR and HIPAA — Audited and compliant, encrypted in transit and at rest.` / `SSO and role-based access — Single sign-on, five workspace roles and project-level permissions.` / `Your data never trains models — Model providers run with zero data retention.` / `PII redaction — An optional add-on that keeps personal data out of the record.` / `Private cloud hosting — Available on the Enterprise plan.` / `Built for production — 99.95% agent uptime and 300,000 messages per minute.`

## §10 Closing CTA and footer
`Build your first agent today.` — no pricing note under it. Footer not recorded: render the marker `[Footer — link lists not recorded in either source]`; no copyright line.

## §8A Motion Table
| # | Movement | Trigger | Claimed behaviour | Duration | Status |
|---|---|---|---|---|---|
| 1 | Hero chat typing turn by turn | Load | Claim from earlier notes | not recorded | Unverified — build static |
| 2 | Atlas status / result animation | Auto | Claim | not recorded | Unverified — build static |
| 3 | Frustration alert pulse; Approve resolves | Auto | Claim | not recorded | Unverified — build static |
| 4 | Routine strip highlights today | Auto | Claim | not recorded | Unverified — no highlight |
| 5 | Sections fade in on scroll | Scroll | Claim | not recorded | Unverified — no fade |
| 6 | Pill buttons glow blue on hover | Hover | Claim | not recorded | Unverified — no glow |
| 7 | Headline scramble on load | Load | Nothing rendered to observe | not recorded | Not observed |
| 8 | Loader / preloader | Load | Nothing rendered to observe | not recorded | Not observed |

Documented movements: 0.

## Responsive
Observed only via a desktop text fetch; tablet and mobile were not verified. Target a 1440×900 desktop layout; a basic single-column fallback on narrow screens is an assumption, not an observation.

## What Does Not Exist
No stats band, no `Free to start…` note, no demo label or resolved outcome on the frustration card, no verified animation, no pricing, no recorded footer, nav labels or announcement content, no video, audio, map, 3D, embed, form, search, cart, checkout, pop-up, modal, cookie banner, newsletter or language switcher. The app behind login/setup is not built.

## Build
One self-contained `index.html`, inline CSS and JS, sections in the order above. Add a small replica notice line at the top (not part of the source) and the footer marker. Use CSS stand-ins for imagery and UI mockups built from recorded text. No external requests or media tags; respect `prefers-reduced-motion`.

## Verify
Scroll top to bottom section by section. Check verbatim copy (double `Frustration`, untouched numbers), element positions, light serif headlines, blue used only on actions, orange only as accents, static demo states, no added sections, footer marker present, no external URLs.
