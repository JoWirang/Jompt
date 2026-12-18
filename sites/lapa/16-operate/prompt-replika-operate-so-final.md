# MetricFlow Digital — SaaS Landing Page, Collaborative AI for Sales (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild MetricFlow Digital (metricflowdigital.example), a fictional collaborative AI product for sales organisations, exactly 1:1, without adding, changing or "improving" anything.

## Goal
Build a self-contained one-page replica (`index.html`) framed as a green ring-binder notebook. English copy verbatim. For learning and design reference only.

## Rules
- Copy text verbatim, all-caps stays all-caps. Keep numbers and codes exactly: "01", "2.0", "Vol. 1", "Ref. B001" (never "B01"), "09.30.26".
- Truncated sentences end with "…" exactly as captured; never complete them.
- Add nothing: no top navigation menu, cookie banner, newsletter, badges, tickers, pricing.
- The four steps and the 01–03 list all show at once (not accordion, carousel or tabs). "Watch the video" opens a video dialog (placeholder), not a link.
- One page only; the product behind "Get started" / "TRY IT OUT" is not built.
- Keep "Date: 2026" in the document-header style footer.
- Headlines serif bold; body sans regular. Do not bold body copy.
- Third-party integration logos become generic icons.

---

# Replica Specification

## §1 Identity
MetricFlow Digital — metricflowdigital.example — SaaS landing: collaborative AI for sales organisations. Description: "MetricFlow Digital connects your sales data to surface where every deal stands and what's next. Your team and agents act together, and you run like a team twice your size." Categories: Software, Artificial Intelligence, Fintech, Productivity, SaaS. Colours: green, white. Colours (estimates): dark green pinstriped outer background #1B3A2C–#143325, light paper sheet #F5F5F0–#FFFFFF, dark green text #143325, dark green pill buttons, thin green rules #2A5A40, light grey product area #E8E8E3. Type: bold green serif headlines, regular green sans body, small all-caps sans labels (generic stacks).

## §2 Notebook frame and ruler bar
Dark green pinstriped outer background; a light paper sheet in the centre with metal binder rings and punch holes on both sides. A ruler-like top bar: "MetricFlow Digital" left, "TRY IT OUT" right. No image logo, no menu.

## §3 Hero
Headline: "Collaborative AI for frontier sales organizations".
Subcopy: "We connect to your sales data (Notewell, Callbell, Chatter, Mailbox, CRMhub and more) to surface where every deal stands and what's next. Your team and your agents act on it together, and you run like a team twice your size." The integration names appear as small inline icons inside the sentence.
Buttons: dark green pill "Get started" and outlined "Watch the video" (dialog).
Below: a large rounded product area holding an auto-playing scripted demo with chapter buttons Quota / Meeting / Draft / Chatter / Next step and a Pause button. The Meeting chapter shows the Holloway deal, "Navigated to Holloway", a checklist with struck items and a People list.

## §4 "Getting Operational with AI"
Intro: "Your team brings the relationships and the judgment. We bring everything they need to act on it." Button "TALK TO US".
1. "The Map" — "See your pipeline clearly." — "We shadow your sales reps and managers to learn how your team sells. Together, we identify friction…" — "CLARITY" — "Where deals stall · What wins deals · Where to focus"
2. "The Plan" — "Give your team more ways to win." — "From CRM updates to follow-ups, we decide together what runs on its own, what goes to an agent, and…" — "CAPACITY" — "More selling time · Broader coverage · Consistent follow-through"
3. "The Build" — "Keep every deal moving." — "We connect your whole stack (CRM, calls, inbox, and more). Then we bring specialized agents into the…" — "MOMENTUM" — "Prepared for every call · Earlier risk signals · Faster deal progress"
4. "The Rollout" — "Watch the results compound." — "We stay involved as MetricFlow Digital learns your business, running it against real deals, fixing what's off,…" — "IMPACT" — "More wins · Stronger adoption · Better retention"

## §5 "Built for sales leaders"
Intro: "With MetricFlow Digital, you catch risk early, coach from real conversations, and forecast with confidence." ("catch", "coach", "forecast" are inline links that turn green on hover.) Button "TALK TO US".
- "01 Know which deals need attention. MetricFlow Digital flags stalled deals and suggests next steps for reps…"
- "02 Make every 1:1 count. You and your rep walk in with the same view of their week. The recap is already…"
- "03 Trust your number. Your forecast updates as deals progress. When it shifts, you can trace the change…"

## §6 Manifesto
"Software doesn't close deals. You do."
- "So it's strange that sales teams revolve around CRMs that were never built for you. They were built…"
- "We think you deserve a proper place to work."
- "Call it a workshop, a studio, a lab, a kitchen. Wherever you do your best work. Same materials, same…"
- "A place like that remembers what you can't, surfaces what matters, keeps you on pace."
- "The relationships, the judgment calls, the close — that part has always been yours. We just built a…"
Signed "Team MetricFlow Digital", dated "09.30.26".

## §7 Footer (document header style)
"MetricFlow Digital", "2.0", "Subject: A PROPER PLACE TO WORK", "Date: 2026", "Vol. 1", "Ref. B001". Links: "Privacy", "Terms", "LinkedIn", "X", "Get started" (destinations unverified, use "#"). "© 2026 MetricFlow Digital Machine Co. All rights reserved." A second "Watch the video" dialog button below.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Hero load | load | No preloader; hero fully loaded |
| 2 | Subtle continuous motion | auto | Demo chat advances, background pattern drifts |
| 3 | Scripted demo | auto | Chapters auto-advance; Pause stops it |
| 4 | Hover "catch" | hover | Word turns green |
| 5 | Chapter "Meeting" | click | Jumps the demo to MEETING |
| 6 | Scroll | scroll | Sections arrive fully formed; no fade or parallax |

## Responsive
Viewport not recorded; layouts unverified. Under 800px hide the side binder rings, keep the paper sheet full width and stack lists.

## What Does Not Exist
No top nav menu, no prices or pricing page, no forms, no popups other than the video dialog, no cookie banner, no newsletter, no language switcher, no dark mode. Unknown: video content, link destinations, continuations of truncated sentences.

## Build
One self-contained `index.html` (inline CSS + JS, no external requests). Demo built as a CSS/JS mock; video dialog as placeholder; generic integration icons. Respect prefers-reduced-motion (demo does not auto-advance).

## Verify
Compare side by side, section by section. Report: No. | Page | Section | Source | Replica | Fix needed | Priority (Critical/High/Medium/Low), ordered from wrong architecture/type/interaction, to missing or invented elements, to changed copy, to small details.
