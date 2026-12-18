# Ridgeline 802 — Conference Recap Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds sparse, typographic event sites: a pale warm background, a giant pixel-block logo, a scrolling list of talks and a plain agenda table.

## Goal
Build a 1:1 replica of the Ridgeline 802 Select 26 site (ridgeline802.example), tab title "Ridgeline 802 | Oct 2 | Ridgeline 802 curated day of talks". It is a one-day conference landing that has become an event recap. Two views in one `index.html`: the recap homepage and the Agenda view (`#/agenda`), reached by "FULL AGENDA ↗".

## Rules
- Copy text verbatim, including capitalisation and punctuation. All-caps strings are typed in caps, not produced with text-transform.
- No top navigation bar, no cookie banner, no prices, no forms, no login, no newsletter.
- Colours: pale warm cream background (#f8f3ef), near-black text, bright green accent (#3ecf8e) for the "26" block and links, deep green brand (#00482f).
- Fonts: the logo is a pixel-block display (approximate with heavy monospace caps); headings plain bold caps; body a small plain sans; times and durations small monospace (generic stacks).
- Photos are labelled descriptive placeholder panels. No video, no iframe.
- No verified motion in the source: the info ribbon and talk cards are static.

---

# Replica Specification

## §1 Identity
Ridgeline 802 Select 26 — "One day of talks on building with Pgsql, AI, and what's next." October 2, 2026, Harbor City, 12 Example Street, 09:00 — 18:00.

## §2 Minimal header
Only a small link "Ridgeline 802 Select 26 home" and, further down, "FULL AGENDA ↗". No nav bar.

## §3 Hero
Large pixel-block logo "Ridgeline 802 SELECT 26" on the left (hidden heading "Ridgeline 802 Select 26 recap", not rendered). On the right: "One day of talks on building with Pgsql, AI, and what's next." and a down arrow.

## §4 Info ribbon
A wide small-caps ribbon, cut off at the edges: "October 2, 2026 · Harbor City · Pgsql · AI · Open Source · 12 Example Street · 09:00 — 18:00".

## §5 Recap
Caps heading "Ridgeline 802 SELECT 26 WAS A DAY OF BIG ANNOUNCEMENTS, HANDS-ON BUILDS, AND CONVERSATIONS WITH THE PEOPLE SHAPING THE FUTURE OF PGSQL."
Body: "Select 26 brought the people building the future of Pgsql together in Harbor City — founders, engineers, and researchers from the teams shaping AI infrastructure, databases, and developer tools." and "Relive the day: every talk is available to watch, with summaries, slides, and key takeaways. Explore the recap and see what the community built."
Buttons "WATCH THE RECAP" and "FULL AGENDA ↗". Image panel beside it, alt "A smiling man with glasses and a blue lanyard holding a glowing blue and green object".

## §6 Talks (24 cards)
Each card: "REPLAY ↗" link, title, speaker(s), role, duration.
1. Keynote — Dara Venn, CEO, Ridgeline 802 & Ilo Marsh, CTO, Ridgeline 802 — 48:12
2. Rowan Achebe (LearnDeep Lab) — Founder, LearnDeep Lab — 26:00
3. Mira Talvan (Ridgeline 802) — Head of Databases — 27:37
4. Sol Penrith (Ridgeline 802) — Head of Shardline — 27:24
5. Corin Hale (Northwind Accelerator) & Ezra Lund (Plainfield Capital) — Partner Emeritus, Northwind Accelerator & Co-Founder, Plainfield Capital — 26:22
6. Tobin Reyes (Wholecraft) & Ana Velasco (Basepoint) — Co-Founder & CEO, Wholecraft & Founder & Managing Partner, Basepoint — 25:41
7. Pell Arden (Paraline) & Cass Moreland (Coastline Partners) — Founder, Paraline & General Partner, Coastline Partners — 23:56
8. Gale Thorne (Northwind Accelerator) — President & CEO, Northwind Accelerator — 24:46
9. Amir Sadek (Codeloop) — Co-Founder & CEO, Codeloop — 24:17
10. Kit Lowry & Ada Jin (Lumen Labs) — Platform Engineering & Head of Product, Lumen Labs — 24:40
11. Stellan Woods (Orchard Computers) — Co-Founder, Orchard Computers — 24:14 (NOT STREAMED)
12. Ridgeline 802 Launch Week 27 — Dara Venn & Ilo Marsh — 27:21
13. Jules Cho & Niko Hart (Open Model Co) — Engineering Lead & Head of Product — 24:44
14. Mastrel: The TypeScript agent framework — Sami Baird, Co-Founder & CEO, Mastrel — 24:53
15. Agents in Production: A Deep Dive — Nuno Calder & Bram Oakes — 23:42
16. Building production agents at ProNet scale — Wen Zhao — 25:15
17. Production-grade AI systems — Kiran Shaw — 25:41
18. Building a production RAG system with Pgsql — Kevan Cole — 25:47
19. Building with RowREST — Silas Chase — 25:52
20. Ridgeline 802 Edge Functions Deep Dive — Tor Schell — 25:29
21. A new way to build internal tools — Mat Morrow — 25:31
22. Ridgeline 802 Auth Deep Dive — Andrin Tal — 25:11
23. Realtime Deep Dive — Tyl Shore — 25:31
24. Vibe coding with Ridgeline 802 — Gil Roche — 24:36

## §7 Footer
Image panel "Ridgeline 802 Select 26"; "Hosted by" + Ridgeline 802 logo; "October 2, Harbor City"; link "Code of conduct"; group "Color theme" with buttons "Use system theme" (pressed), "Use light theme", "Use dark theme".

## §8 Agenda view (#/agenda)
Pixel logo; "The latest agenda for both stages. Times update live on the day."; down arrow; "October 2nd / 12 Example Street / Harbor City"; button "SEE THE RECAP". Heading "Agenda → Main Stage / Build Stage" (Main Stage selected). Time zone control "TIME — PT (Venue time, Harbor City, checked) / GMT+3 (Your time)". Columns "TIME", "TITLE", "SPEAKERS". Main Stage rows:
1. 09:00 — 10:00 Doors Open & Breakfast
2. 10:00 — 10:50 Keynote — Dara Venn, CEO, Ridgeline 802 / Ilo Marsh, CTO, Ridgeline 802
3. 10:50 — 11:15 Rowan Achebe (LearnDeep Lab)
4. 11:15 — 11:35 Mira Talvan (Ridgeline 802)
5. 11:35 — 12:00 Sol Penrith (Ridgeline 802)
6. 12:00 — 1:25 Lunch
7. 1:30 — 1:55 Corin Hale (Northwind Accelerator) & Ezra Lund (Plainfield Capital)
8. 2:05 — 2:30 Tobin Reyes (Wholecraft) & Ana Velasco (Basepoint)
9. 2:40 — 3:05 Pell Arden (Paraline) & Cass Moreland (Coastline Partners)
10. 3:15 — 3:40 Jules Cho & Niko Hart (Open Model Co)
11. 3:50 — 4:15 Gale Thorne (Northwind Accelerator)
12. 4:25 — 4:50 Amir Sadek (Codeloop)
13. 5:00 — 5:25 Kit Lowry & Ada Jin (Lumen Labs)
14. 5:35 — 6:00 Stellan Woods (Orchard Computers) NOT STREAMED
15. 6:15 — 8:00 Closing Remarks & Party
Rows with a talk carry "REPLAY ↗". Same footer.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Pixel logo on load | not recorded | not recorded | not observed |
| 2 | Info ribbon | static, no marquee in CSS | none | not observed |
| 3 | Talk cards on scroll | not recorded | not recorded | not observed |
| 4 | "FULL AGENDA ↗" opens agenda view | instant | none | verified |
| 5 | Default transitions (CSS) | 150ms–200ms | cubic-bezier(.4,0,.2,1) | measured in CSS |
| 6 | REPLAY, theme, stage tab, time zone clicks | not observed (dead links in build) | none | not observed |

## Responsive
Only desktop was observed. Build: talk cards in a multi-column grid above 768px, one column below; hero logo scales with viewport width.

## What Does Not Exist
Top nav bar, cookie banner, prices, forms, login, newsletter, verified motion, Build Stage content, Code of conduct content, replay pages.

## Build
One `index.html`, inline CSS/JS, hash routing between home and `#/agenda`. Unobserved controls are inert (`href="#"`). Respect prefers-reduced-motion.

## Verify
- 24 talk cards and 15 agenda rows present with exact text.
- "FULL AGENDA ↗" switches to the agenda view; "SEE THE RECAP" and the home link return.
- No external resources.
