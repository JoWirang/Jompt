# SyncHarbor 35 — Hero Section of a Developer-Tool Marketing Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, visual hierarchy, design systems, responsive design, accessibility). Rebuild the SyncHarbor 35 hero section (syncharbor35.example) as an exact 1:1 replica: look, copy, numbers, colours, layout, components and behaviour, without adding, changing or "improving" anything.

## Goal
Deliver one self-contained hero section of the SyncHarbor 35 marketing site for Voltframe desktop apps (build, sign, distribute, update). Scope is the hero only, as curated in the gallery capture. Do not build the full homepage (wall of love, ops stack, pricing, FAQ, cross-sell) and do not build any gallery chrome (gallery nav, breadcrumb, Save/Copy, "See similar", "Explore similar sections").

## Rules
- Copy text verbatim. Do not paraphrase, shorten, change case or punctuation. "Release, Secure and Scale your Voltframe App" stays as is; "Bulletproof your App" keeps the capital A; "Start free trial ›" keeps the "›"; "Thu 9 May 15:09" stays as is.
- Do not fix the truncated terminal fragments "alex@syncharbor35…" and "…tframe-app"; keep them cut off.
- Do not change numbers or dates.
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, eyebrow labels, tickers or decorations. "Upload your app" is a feature-column title only, never a hero button.
- Keep the interaction model: the Terminal window is a static mockup, not a working terminal; the three feature columns are static text, not clickable cards.
- Keep "Prepare to supercharge your Voltframe app." as the description of the first feature column, not as a hero supporting line.
- Headline weight is bold, not extra-bold.
- Motion was not observed (the capture video showed "Unable to play media."). Show a still frame; do not invent animated glows.
- The Voltframe and SyncHarbor 35 logos are protected marks: use rebuilt stand-in SVGs and note this as a difference.
- If a detail is uncertain, pick the version closest to the capture and do not invent; list it as uncertain.

---

# Replica Specification

## §1 Identity
SyncHarbor 35 (syncharbor35.example) — hero section of an end-to-end Voltframe developer-tool marketing site. Observed 22 Nov 2026 via a text/DOM fetch and a browser capture (still frame). English only. Dark mode. All hex values are visual estimates; no font names are published.

Palette: near-black canvas `#0a0a0f`; dark purple/blue glow `#2a1a5e` / `#1e3a8a` under the hero; pale blue panel `#c7d8f5` under the Terminal window; headline white `#ffffff`; secondary grey `#9aa0b0`; primary button blue `#2563eb`; secondary button dark grey `#1f2937`; Voltframe icon blue `#47848f` / `#2f7fb8`; Terminal panel `#111827` with title bar `#1f2937`. Faint diagonal line decoration in the hero background.

Typography: one clean geometric sans (generic stack). Large bold white single h1; small all-caps pill badge; medium grey subheading; feature titles medium, white, bold; descriptions small grey; Terminal text small monospace. "Log in" is a pill; hero buttons moderately rounded; Terminal window has small rounded corners.

## §2 Layout
One section, desktop landscape, content centred in a single column. Vertical order: hero header/nav → pill badge → headline → subheading → two buttons → three feature columns → macOS-style Terminal window on a pale blue panel. Near-black background with a purple/blue glow at the bottom and faint diagonal lines.

## §3 Header / nav
Left: SyncHarbor 35 logo + "for Voltframe". Centre/right: "Products" (dropdown indicator), "Docs", "Changelog", "Blog". Top right: pill button "Log in". Destination URLs were not recorded (use `href="#"`). Dropdown contents were not recorded: label and indicator only.

## §4 Badge
"⚡ END-TO-END VOLTFRAME" (small pill, all caps, with "⚡").

## §5 Headline and subheading
One h1: "Release, Secure and Scale your Voltframe [blue Voltframe icon] App". Conflict: the fetch also returned an unspaced "…VoltframeApp" variant; follow the spaced variant with the icon.
Subheading: "Effortless deployment, robust security and seamless auto-updates."

## §6 Hero buttons
"Start free trial ›" (blue) and "Read docs" (dark grey). Conflict: an older note listed "Upload your app" as the action; follow the capture (the two buttons above).

## §7 Three feature columns
1. "Upload your app" — "Prepare to supercharge your Voltframe app."
2. "Bulletproof your App" — "Vulnerabilities identified, best practices suggested."
3. "Ensure smooth distribution" — "Keep your customers current with reliable updates."

## §8 Terminal window
Sits on the pale blue panel. Title bar: "Terminal". Readable content: "Thu 9 May 15:09", prompt "alex@syncharbor35…", fragment "…tframe-app". The bottom of the window is cropped; mark the rest with placeholders, do not invent commands. Static mockup.

## §8A Motion Table
Documented: 0 movements. The capture is a single still frame; build no motion from this table without a fresh live observation.

| # | Movement | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Glass hero glow drifting + mockup parallax | auto | Slow moving light, parallax on product mockup | not recorded | Unverified older claim |
| 2 | Smoke-test checklist animating step by step | scroll | Checking → passed | not recorded | Unverified older claim (not in hero) |
| 3 | Feature blocks reveal on scroll | scroll | Blocks appear | not recorded | Unverified older claim |
| 4 | Pricing cards lift | hover | Cards rise | not recorded | Unverified, outside scope |
| 5 | FAQ accordion | click | Height animation | not recorded | Unverified, outside scope |
| 6 | Customer wall fade-in | click | "Click to see" | not recorded | Unverified, outside scope |
| 7 | Text scramble on load | load | None seen | not recorded | Not observed |
| 8 | Loader on load | load | None seen | not recorded | Not observed |
| 9 | Looping hero video | auto | "Unable to play media." then a still frame | not recorded | Not observed |

Hover, active, empty, loading and error states were not recorded.

## Responsive
Observed on desktop landscape only. Tablet/mobile layouts are unverified; keep the section readable on narrow screens (stack the feature columns, wrap the nav) without inventing new behaviour.

## What Does Not Exist
No homepage sections beyond the hero; no gallery chrome; no "Upload your app" hero button; no form, search field, cart, checkout, popup, modal, cookie banner, newsletter, video/audio player or footer; no language switcher or light/dark toggle. Older audit suggestions (FAQ accordion, named cross-sell, checklist animation, h1 "fixes") are intentionally not applied.

Uncertain: hero motion; most terminal command text; text hidden behind the gallery's "See similar" pill; nav/button URLs and "Products" dropdown contents; exact padding, max width, font sizes; page title and scroll behaviour of the header. Homepage context outside the hero (not built): "Wall of love", "The Voltframe ops stack", pricing Essential $100/Month, Performance $300/Month, Scale $1,200/Month, Enterprise, FAQ "Questions & answers", cross-sell "Want something simpler?".

## Build
Build only from this specification. One hero section in one self-contained `index.html` with inline CSS and JS. Protected logos become rebuilt stand-in SVGs. Unreadable terminal text becomes placeholders. No external requests, fonts, images, video or audio.

## Verify
Compare the replica with the capture section by section. Report differences as: No. | Page | Section | In the source | In the replica | Fix needed | Priority (Critical/High/Medium/Low). Order by impact: (1) wrong architecture, typography, line breaks or interaction model; (2) missing or invented elements; (3) paraphrased copy, "fixed" typos, changed numbers; (4) small details such as spacing, punctuation, link styling, over-used accent colour.
