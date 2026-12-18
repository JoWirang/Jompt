# SyncHarbor 59 — AI travel-planning web app, chat start screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (visual hierarchy, design systems, accessibility). You rebuild one web app screen of SyncHarbor 59 exactly 1:1: layout, copy, colours, components and behaviour, without adding, changing or "improving" anything.

## Goal
Rebuild the SyncHarbor 59 "Chat Start" screen (captured in the ScreenVault gallery, observed 22 Nov 2026) as one self-contained desktop landscape HTML page with three columns. Location-based recommendations are a snapshot of that date.

## Rules
- Copy text verbatim, including truncations: "Loftline Harborside Downtown – …" and "@syncharbor59.example…" stay cut off with "…".
- Add nothing: no sections, buttons, forms, popups, cookie banners, badges or tickers beyond the spec. Do not invent titles for the cut-off "Get inspired" cards.
- Keep the interaction model: filter pills stay pills, the input stays a single large box.
- One screen stays one screen; do not copy the public marketing homepage.
- Replace all photos with generated gradient stand-ins of similar composition and colour mood.
- When unsure, pick the version closest to the capture and do not invent.

---
# Replica Specification

## §1 Identity
SyncHarbor 59 — web chat start / home for AI travel planning. Gallery description: "Chat interface displaying travel suggestions with a prominent input box and a navigation menu." English only; no theme toggle; no video, audio, rendered maps or 3D.

## §2 Palette, Type and Layout
White #FFFFFF; ink #111111; sidebar and filter pills pale grey #F5F5F5; mobile promo card mint #D9F2E6; metadata grey #888888; white labels over photos; "Create a trip" card blue #2E6BFF. Sans-serif; bold heading; small regular nav; fully rounded pills; rounded photo cards and input. Desktop landscape, three columns: left sidebar ~200 px, centre chat area, right recommendations column. No separate header or footer.

## §3 Left Sidebar
Logo "✦ SyncHarbor 59.". Nav in order: "Chats" (badge "1"), "Explore", "Saved", "Trips", "Updates", "Inspiration", "Create". Grey pill button "New chat". Mint card: "SyncHarbor 59 for mobile — Personalized recs, real-time answers and location smarts. Learn more" with a phone image. User row: "AS / Alex Smith / @syncharbor59.example…" with "…" menu.

## §4 Centre Top Bar
Left "New chat". Centre filter pills "Where" / "When" / "2 travelers" / "Budget". Right "Invite" and "Create a trip" (suitcase icon).

## §5 Centre Body
Heading "Where to today, Alex?". Sparkle avatar with "Hey there, I'm here to assist you in planning your experience. Ask me anything travel related." Floating pill "What can I ask SyncHarbor 59?" above a large input box "Ask anything…".

## §6 Right Column — For you
"For you in 📍 Harbor Square" with a "Map" toggle and "Explore" on the right. Three photo cards: "Maison Corvel / French" (bar interior), "Tinyvault Museum / Attraction" (museum), "Loftline Harborside Downtown – … / Hotel" (blue hotel, title truncated).

## §7 Right Column — Get started and Get inspired
"Get started": "Take our travel quiz" (beach illustration), "Create a trip" (blue card, car and flamingo), "Creator tools" (yellow curve). "Get inspired" + "See all": photo cards (arches, bridge, rooftop terrace) cut off at the bottom, titles unreadable.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Text scramble | load | None observed | Not observed |
| 2 | Greeting typing effect | load | Text shown statically | Not observed |
| 3 | Card carousel | swipe/click | Cards static | Not verified |
| 4 | Filter pill dropdowns | click | Pills static, options unknown | Not verified |
| 5 | Map toggle | click | Static toggle | Not verified |
| 6 | Hover | hover | Not verified | Not verified |
Source was a single static capture: build no animation from this table.

## Responsive
Observed only as one desktop landscape screen. Tablet and mobile layouts are unverified; do not guess them.

## What Does Not Exist
No loader, page header or footer; no chat messages beyond the greeting; no rendered map; no prices or booking flow; no popups, modals or cookie banners; no video, audio or 3D; no pagination or load-more.

## Build
One self-contained HTML file (inline CSS and JS), desktop landscape, three columns as specified. Photos as CSS gradient stand-ins. System fonts only, no external requests.

## Verify
Compare replica and capture side by side. Report: No. | Section | Original | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage: architecture, typography and interaction model; missing or invented elements; paraphrased or "fixed" text; small spacing and colour details.
