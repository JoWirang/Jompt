# OpsLedger — SaaS finance dashboard, single web screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (visual hierarchy, design systems, accessibility, responsive web). You rebuild one web screen of OpsLedger exactly 1:1: layout, copy, numbers, colours, components and behaviour, without adding, changing or "improving" anything.

## Goal
Rebuild the single OpsLedger dashboard overview screen (captured in the ScreenVault gallery, observed 22 Nov 2026) as one self-contained HTML file in a desktop landscape layout. All figures are a snapshot of that capture (data range "Jul 1 '24 – Jul 9 '25"), not live data.

## Rules
- Copy text verbatim: no paraphrasing, no case or punctuation changes. "What's my burn rate" stays "What's my burn rate".
- Do not change numbers or dates: "$11,135.04", "vs $7,669 last period", "Jul 1 '24 – Jul 9 '25".
- Add nothing: no extra sections, buttons, forms, popups, cookie banners, badges, tickers or decoration. Do not invent amounts for Spending categories or a score for Invoices.
- Keep the interaction model: dropdowns stay text + chevron; Assistant chips stay chips.
- One screen stays one screen. Do not mix in the OpsLedger marketing homepage ("OpsLedger is joining LedgerPeak", "The business stack for modern founders", "Start your trial").
- Keep element positions: "vs $7,669 last period" sits next to the headline number; the "<" ">" arrows sit bottom-right of the chart.
- No invented motion (no count-up, scramble or loader). Avatar and logo are generic shapes (grey circle, asterisk).
- When unsure, choose the version closest to the capture and do not invent.

---
# Replica Specification

## §1 Identity
OpsLedger — business finance stack for founders; dashboard overview after sign-in. Gallery description: "Dashboard displaying revenue chart, assistant, spending breakdown, and invoice information." English only, no dark/light toggle, no video, audio, maps or embeds.

## §2 Palette and Type
White background #FFFFFF; primary ink #111111; secondary grey #6B7280–#9CA3AF; Current Period bars #111111; Last Period bars #D1D5DB; dashed gridlines #E5E7EB; card borders #EEEEEE. Spending accents: Office Supplies red #DC2626, Other black #111111, Internet And Telephone salmon #F87171. Invoices accent: vertical green bar #22C55E. Headline number in a system monospace, very large; body in a system sans-serif; left aligned; small-to-medium radii; no shadows, thin borders only.

## §3 Top Bar
Left to right: OpsLedger logo; search field "Find anything…" with shortcut chip "⌘K"; pill "Pro trial · 7 days left"; bell icon; avatar (circle). Nothing else.

## §4 Left Rail (icon-only, no labels)
Top to bottom: asterisk logo, then chart, inbox, list, doc, timer, people, briefcase, grid, gear icons. Active icon not recorded.

## §5 Chart Controls and Headline
Dropdown "Revenue ▾"; date range "Jul 1 '24 – Jul 9 '25 ▾"; filter icon. Headline "$11,135.04" (monospace, dominant) with grey "vs $7,669 last period" beside it. Legend: "● Current Period" (black dot), "● Last Period" (grey dot).

## §6 Bar Chart
Grouped monthly bars (Current black + Last light grey). X axis 13 labels: Jul, Aug, Sep, Oct, Nov, Dec, Jan, Feb, Mar, Apr, May, Jun, Jul. Y axis 0–6000 (middle labels 2000/4000 are a visual estimate). Dashed horizontal gridlines. Peak in Aug/Sep; bar heights are visual estimates. Pagination arrows "<" ">" bottom-right. No tooltips, value labels or trend line.

## §7 Bottom Cards (partly cut off by the viewport)
- Assistant: title "Assistant"; chips "What's my burn rate" and "What's my runway". No input, answer or send button recorded.
- Spending: title "Spending — Last 30 days ▾"; rows "Office Supplies" (red square + progress bar), "Other" (black), "Internet And Telephone" (salmon), then cut-off rows. No amounts.
- Invoices: title "Invoices"; "+" button; sub-card "Good / Payment score" with a vertical green meter. No score or invoice list.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Text scramble | load | None observed | Not observed |
| 2 | Headline count-up | load | Number shows final value statically | Not observed |
| 3 | Bars growing | load | Bars render fully, static | Not observed |
| 4 | Chart pagination | click | Arrows static | Not verified |
| 5 | Dropdown open | click | Static text + chevron, options unknown | Not verified |
| 6 | Hover | hover | Not verified | Not verified |
Source was a single static capture: build no animation from this table.

## Responsive
Observed only as one desktop landscape screen. Tablet/mobile layouts are unverified; do not guess them.

## What Does Not Exist
No forms, big CTAs, hero, pricing, testimonials or footer; no popups, modals or cookie banners; no load-more or infinite scroll; no video, audio, maps, 3D or social embeds; no language switcher or theme toggle; no bottom tab bar; no rail labels; no Spending amounts; no Invoices score.

## Build
One self-contained HTML file, inline CSS and JS: icon rail + top bar + content (controls, headline, legend, bar chart, three bottom cards cut off by the viewport). Snapshot data only. Generic avatar and logo shapes. System font stacks only, no external requests.

## Verify
Compare replica and capture side by side, section by section. Report differences as: No. | Section | Original | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage: architecture, typography and interaction model first; then missing or invented elements; then paraphrased text or changed numbers; then small spacing and colour details.
