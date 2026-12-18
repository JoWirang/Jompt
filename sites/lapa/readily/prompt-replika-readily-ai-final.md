# Stackline 19 — AI Healthcare Compliance SaaS (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds SaaS company sites 1:1: white backgrounds, large serif headings with italic words, product mock-ups, pinned scroll sections, card grids and rounded footers.

## Goal
Build a 1:1 replica of Stackline 19 (stackline19.example), "AI Healthcare Compliance for Managed Care" — homepage plus the About page as a view in one `index.html`. Build only from this specification.

## Rules
1. Copy text verbatim. Do not change numbers ("2.3%", "8 regulations updated", "3 states affected", "12 tasks generated", "25 million", "46", "© 2026").
2. Add nothing: no popup, no cookie banner, no age gate, no email or phone, no invented captions, FAQ answers or tab contents.
3. Unreadable or truncated text stays out or truncated (hero caption, the two small paragraphs on the sky image, the rest of the Monitoring paragraph, the middle of the About story).
4. Build verified motion only: the pinned "Compliance, handled." steps advancing 01 → 04 on scroll, the header "Product" link jumping to "04 Audit Review", and the pinned full-screen sky image. Durations are not recorded.
5. Never invent hex codes or font names beyond the measured values in §1. No video.

---

# Replica Specification

## §1 Identity
- Name: Stackline 19 — SaaS / company profile, AI compliance platform for managed care. Tab titles: "Stackline 19 | AI Healthcare Compliance for Managed Care" and "About | Stackline 19". Observed 26 Nov 2026, reloaded twice.
- Palette (described): white background, near-black text; bright green buttons and highlights; dark green closing CTA panel; pale cream/beige rounded footer; bright blue sky imagery; yellow "View open roles" button. Measured hexes: `#17605c`, `#8eeba5`, `#bcf6ff`, `#e2ddd6`, `#f6f4f1`, `#e9e5e0`, `#79736b`, `#58534d`.
- Type (described): large black serif headings with italic words ("handled.", "Audit-ready,"); smaller regular dark-grey body; small uppercase grey or green labels. Measured: a headline serif (Fragmenta) and body sans — use generic stacks.
- Measured transition token `.15s cubic-bezier(.4,0,.2,1)`; containers up to 1280px.

## §2 Header (sticky, white)
Asterisk/star logo + "Stackline 19" (serif). "Product", "Resources" (chevron), "Case Studies", "Guides", "Company" (chevron), "Login", bright green "Book a Demo". "Product" is an anchor to the "04 Audit Review" step on the homepage.

## §3 Hero
Faint pale-blue radial glow at top centre. Eyebrow "AI-POWERED COMPLIANCE FOR MANAGED CARE". Three-line serif heading "Compliance," / "handled." / "Audit-ready," (last two italic). Text: "Stackline 19 is the AI-native compliance intelligence platform for managed care. It connects requirements to policies, owners, evidence, and audits — so nothing slips through." Buttons: green "Book a Demo", white outline "Watch the Platform" (small play triangle).
Dashboard mock-up: left panel "Stackline 19" with "Home", "Compliance", "Regulations", "Evidence", "Audits" and a dark green "Audit Preparation" card; centre "Good morning, Elena — Here's what's new in Compliance today." with cards "AI Regulatory Brief", "Regulatory Change 2.3% 8 regulations updated / 3 states affected / 12 tasks generated", "Compliance Tasks New / High Risk / Critical"; right "Regulatory Changes" with "Policy P-112 updated — Stackline 19 detected a compliance requirement change and updated 12 policies." Caption below not legible.

## §4 Logo Strip
"TRUSTED BY COMPLIANCE TEAMS AT": "Westvale Care", "MERIDALE", "Bayshore Alliance for Health", "IVHP Inland Valley Health Plan", "SILVER SHORE HEALTH PLAN", "Unity", "CareHarbor", "Health Plan of San Verano".

## §5 Compliance, handled. (pinned)
- "Compliance, handled." / "One platform for the full compliance lifecycle" / "Regulatory change hits fast. Stackline 19 turns it into clear, owned, auditable work — from the moment a requirement appears to the moment an audit closes."
- Three columns "REGULATORY CHANGE / POLICY / TASKS":
  - "New regulatory requirement — Stackline 19 watches every source for you. It captures, categorizes, and summarizes the impact of each change — before it becomes a problem." ("AI Summary", "Impact: High")
  - "Updated policy — Stackline 19 drafts policy updates against the new requirement and routes them for approval. Changes to policies and tasks are tracked with full audit trails." ("Edit Policy", "View changes")
  - "Auditable tasks — Stackline 19 converts requirements into assigned, deadline-driven tasks — each one linked to its policy and evidence, so nothing is missed." ("Assign Owner", "Task 3 of 12")
- Tabs "01 Regulatory Change" (selected, green underline), "02 Policy", "03 Tasks", "04 Audit Review". Scroll advances 01 → 04 while the section stays pinned.
- "04 Audit Review": "Stop hunting for evidence." — "Every audit-ready piece of evidence is already linked to its requirement, policy, and owner. Stackline 19 assembles it in one click." — "Try Audit Review", "Learn more". Case-file UI cards "UM-105", "UM-212", "Case File 1", "UM-318", "RPT-04", "PROC-030", label and chip "Assessing".

## §6 Built for every corner of compliance
"Built for every corner of compliance" — "Stackline 19 adapts to every compliance workflow. Choose a workflow to see how Stackline 19 handles it." Tabs "01 Utilization Management", "02 Claims", "03 Appeals & Grievances", "04 Fraud, Waste & Abuse", "05 Network Adequacy". Heading "Utilization Management" — "From prior authorization to concurrent review, Stackline 19 makes UM decisions traceable, consistent, and audit-ready." — green link "Explore UM workflows". Features (first has a dark green left border):
1. "Prior authorization management — Turn fragmented requests into a clear, traceable workflow."
2. "Concurrent review — Keep every review documented, timed, and defensible."
3. "Determination letters — Generate accurate, compliant letters in minutes, not hours."
4. "Denial and appeal workflows — Track every denial, appeal, and overturn with full context."
5. "UM reporting and audits — Pull audit-ready reports in seconds."

## §7 All connected. No spreadsheets. (pinned)
Full-screen sky image (bright blue sky, white clouds, green hills) with large white "All connected." and "No spreadsheets." ("spreadsheets" struck by a thin diagonal line) and green "Learn more". Two small paragraphs not legible.

## §8 Monitoring that never stops
Green label "MONITORING". Heading "Monitoring that never stops". Text (truncated): "Stackline 19 scans federal and state sources every day, comparing each change against your policies and the tasks you have open." Wide monitoring dashboard screenshot (contents not captured).

## §9 Everything you need to run compliance
1. "Compliance that starts at the source — Stackline 19's AI ingests thousands of federal and state regulatory updates, distilling them into clear summaries and prioritized actions, so you can act faster with less effort."
2. "No more digging for evidence — Stackline 19 compiles evidence across your policy library, assigns ownership, and links it all to the audit, so preparation takes hours, not weeks."
3. "A system of record you can trust — Track every change, every decision, and every approval. Stackline 19 gives you a complete, defensible trail from the first requirement to the final audit."
4. "Teams stay aligned, automatically — Shared dashboards and real-time updates keep compliance, clinical, and operations teams on the same page — no duplicate work, no dropped handoffs."
5. "Audits that close with confidence — With every requirement traced to its owner, policy, and evidence, Stackline 19 gives auditors a complete picture without the scramble."
6. "Built for healthcare — SOC 2 Type II certified, with HIPAA compliance built in. Your data stays protected and governed at every step."

## §10 FAQ
"Questions, answered" — all closed, answers not recorded: "How does Stackline 19 keep compliance current?", "Can Stackline 19 integrate with my existing systems?", "What makes Stackline 19 different from generic AI tools?", "Is my data secure with Stackline 19?", "How long does implementation take?"

## §11 Closing CTA
Dark green panel: "Ready when you are." — "See how Stackline 19 can turn compliance from a burden into an advantage." — "Book a Demo", "Watch the Platform". Below: wide image of green hills and clouds.

## §12 Footer
Rounded cream panel. Top right "© 2026 Stackline 19. All rights reserved." Left: logo and "Stackline 19 is an AI-native compliance intelligence platform for healthcare. It connects regulatory requirements with policies, assigned actions, audits and supporting evidence, so compliance teams can see what changed, who owns the response and whether the work is complete." Columns: "PRODUCT" — Product, Trust Center, Book a Demo; "RESOURCES" — Case Studies, Guides; "COMPANY" — About, Newsroom, Careers; "LEGAL" — Privacy Policy; "FOLLOW US" — ProNet, Seedforge. Green particle/hill art in the bottom corner.

## §13 About View
"About" — "We help healthcare compliance teams stay audit-ready." Wide sky image with small white paper sheets and one green sheet floating.
- "OUR STORY" — "Freedom from manual compliance work" — "Compliance teams sit at the center of every regulatory change, translating requirements into action." … "Health plans, state agencies, IPAs and MSOs use Stackline 19 to support more than 25 million covered lives. We're building the tools that make that work visible, accountable, and sustainable."
- "Built to extend compliance expertise." — "Stackline 19 takes on the manual work of compliance, giving teams visibility and accountability in one place." Stats: "Covered lives supported — 25 million"; "States — 46".
- "TEAM" — "Leadership": Marcus Ilan — Co-founder & CEO; Noa Ferrante — Chief Compliance & Product Officer; Riya Desmond — Chief Operating Officer; Idris Kahale — VP of Engineering; Helena Moorcroft — Chief Marketing Officer; Joan Ashbury — Advisor, Healthcare Operations; Callum Reyne — Chief Information Security Officer.
- "JOIN US" — "Build better tools for healthcare." — "Help healthcare teams spend less time on manual compliance work and more time on the decisions that matter." — yellow "View open roles".
- "INVESTORS" — "Backed by leading investors in healthcare and technology." — Northlight Ventures, Pacific Health Care Foundation, Seedforge.
- Same footer.

## §8A Motion Table
| # | Element | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | "Compliance, handled." tabs advance 01 → 04, section pinned | Scroll | verified | not recorded |
| 2 | Header "Product" jumps to "04 Audit Review" | Click | verified | not recorded |
| 3 | Full-screen sky image pinned | Scroll | verified | not recorded |
| 4 | "Watch the Platform" plays video | Click | not observed | not recorded |
| 5 | FAQ accordion opens | Click | not observed | not recorded |
| 6 | Workflow tabs 02–05 change content | Click | not observed | not recorded |
| 7 | "Resources" / "Company" dropdowns | Click | not observed | not recorded |
| 8 | CTA buttons | Click | not observed | not recorded |
| 9 | Diagram card buttons | Click | not observed | not recorded |

Measured CSS (not §8A): `sl19-demo-fade-in` 240ms, `sl19-demo-fade-out` 180ms, `article-settle` 2.8s `cubic-bezier(.16,1,.3,1)`.

## Responsive
Only desktop observed; tablet and mobile not verified. Stack columns and grids on narrow screens.

## What Does Not Exist
No popup, cookie banner, age gate, email or phone, forms, login flow or purchase.

## Build
One `index.html`, inline CSS/JS, About view at `#/about`. Imagery as CSS gradients. Pinned sections via `position: sticky`; the step index follows scroll progress. Respect prefers-reduced-motion.

## Verify
Copy verbatim; section order §2–§12; only verified motion built; no external resources.
