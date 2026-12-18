# BriefcaseOps 26 — AI code editor web app, Plugins settings screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (visual hierarchy, design systems, accessibility). You rebuild one web screen of BriefcaseOps 26 exactly 1:1: layout, copy, colours, components and behaviour, without adding, changing or "improving" anything.

## Goal
Rebuild the BriefcaseOps 26 Settings › Plugins screen (captured in the ScreenVault gallery, observed 22 Nov 2026) as one self-contained desktop landscape HTML page. The target is this single settings screen, not the BriefcaseOps 26 marketing homepage (install command, testimonials, pricing) and not the gallery's own chrome (breadcrumb, "Save"/"Copy", tag chips, "See similar").

## Rules
- Copy text verbatim; no paraphrasing, no case or punctuation changes.
- Add nothing: no plugins in the empty list, no dialogs for the buttons, no popups, cookie banners, badges or decoration.
- Keep the interaction model: tabs and sidebar items are static navigation; buttons are static.
- One screen stays one screen; do not build other settings pages.
- Light theme, plain white, no gradients.
- When unsure, pick the version closest to the capture and do not invent.

---
# Replica Specification

## §1 Identity
BriefcaseOps 26 — Settings, Plugins section. Desktop-app-style settings window captured as a web screen, desktop landscape, light theme. English only; no video, audio, maps, 3D or embeds.

## §2 Palette and Type
White #FFFFFF; ink #111111; secondary grey #6B7280; thin dividers #E5E7EB; blue link #2563EB ("Learn more"); black buttons #111111 with white text; field border #D1D5DB; grey avatar dot #D1D5DB. One clean system sans-serif; large medium-weight heading; medium card titles; smaller regular body. Small radii (not full pills); no notable shadows; cards bounded by thin lines.

## §3 Top Bar
Logo "BriefcaseOps 26"; tabs "Dashboard" and "Settings" (active, underlined); right side "Log in", "Sign up" and a small empty grey avatar dot.

## §4 Settings Sidebar
In order: General, Models, API Keys, Rules & Memory, Integrations, Notifications, Privacy, Beta, Network, Appearance, Plugins (active), About.

## §5 Main Heading
"Plugins".

## §6 Card 1 — Extension Marketplace
Title "Extension Marketplace Plugins". Text "Install plugins from the Extension Marketplace. These plugins run locally in the editor." Button "Install plugin".

## §7 Card 2 — MCP
Title "MCP Plugins". Text "Integrate custom tools with plugins via MCP servers. Learn more" ("Learn more" as blue link). Button "+ New MCP server".

## §8 Filter Row and List
Input with placeholder "Filter plugins…" and small grey note "These plugins are not yet supported on BriefcaseOps 26." The plugin list area is empty in the capture; leave it empty. Content below the MCP card is cut off.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Tab / sidebar switching | click | Static navigation | Not verified |
| 2 | "Install plugin" | click | No dialog observed | Not verified |
| 3 | "+ New MCP server" | click | No dialog observed | Not verified |
| 4 | Filter input | type | List empty, behaviour unknown | Not verified |
| 5 | Hover on links/buttons | hover | Not verified | Not verified |
| 6 | Page-load animation | load | None observed | Not observed |
Source was a single static capture: build no animation from this table.

## Responsive
Observed only as one desktop landscape screen. Smaller layouts are unverified; do not guess them.

## What Does Not Exist
No accordion, carousel, sticky scroll effects, counters, text scramble, pagination, load-more, sliders, forms beyond the filter input, cart, checkout, modals or popups; no installed plugin rows; no marketing homepage content; no gallery chrome.

## Build
One self-contained HTML file (inline CSS and JS), desktop landscape: top bar, settings sidebar, main column with heading, two cards, filter row and empty list. System sans-serif only, no external requests.

## Verify
Compare replica and capture side by side. Report: No. | Section | Original | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage: architecture, typography and interaction model; missing or invented elements; paraphrased text; small spacing and colour details.
