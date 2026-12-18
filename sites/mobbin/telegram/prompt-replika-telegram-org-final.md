# BeaconStack Prime — Messaging App Website (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds plain, fast, text-led product sites: a white page, a narrow centred column, blue links and one round blue paper-plane logo.

## Goal
Build a 1:1 replica of the BeaconStack Prime website (https://beaconstackprime.example), a fictional cloud-based messaging app for mobile and desktop with a focus on security and speed. One `index.html` with two views: the home page and the Apps page (`/apps/`, built as a second view that opens from "Apps" in the navigation and returns to home from "Home"). English copy verbatim.

## Rules
- Copy every string verbatim. Text was read from screenshots only (Mobbin reference, observed live 28 Nov 2026, desktop, home page loaded twice — both loads identical).
- The three "Recent News" headlines are truncated on the source; show them cut and never complete them.
- No cookie banner, pop-up, chat widget, login or form exists. Nothing was filled in or signed into.
- Nothing animated was verified (§8A: 0 verified, 3 unobserved). The hero logo and the duck illustration are static. The only state change is a blue underline under a download link on hover, without motion.
- Colours were observed in words only: plain white background, black text, blue links, a blue round paper-plane logo, yellow duck illustrations in the features area, a plain footer in columns. Measured values from a terminal inspection (not from the browser observation): blue #0088cc (most used), #179cde, #0a76ba, #3faee8, white #fff, greys #777, #eee, #333. Text sizes 12–26px; radii 4px, 10px, 16px, 50%.
- Type: black sans-serif text on white. Use a generic sans-serif stack; no font names.
- Imagery as CSS/SVG placeholders. Desktop only was checked.

---

# Replica Specification

## §1 Identity
- Name: BeaconStack Prime. URL: https://beaconstackprime.example. Type: cloud-based messaging app for mobile and desktop, focused on security and speed. Language: English.
- No login gate, no age gate, no cookie banner.
- Page order: navigation — hero — "Recent News" — download links — "Why BeaconStack Prime?" (features + duck illustration) — footer.

## §2 Top navigation
One row: "Home", "FAQ", "Apps", "API", "Safety", "EN", "Follow on X". Hovering "Apps" showed no dropdown and no visible change.

## §3 Hero
Centred: blue round paper-plane logo (placeholder), "BeaconStack Prime" (not an `<h1>` on the source), tagline "a new era of messaging".

## §4 Recent News
"Recent News", a list with the date left of each headline:
- "Aug 25" — "Welcome Messages and More: Rich Text Editor, Gift and Giveaway Filters" [truncated]
- "Jul 14" — "Rich Text Editor, 24 Hours for Gifts" [truncated]
- "Jun 11" — "Smartwatch Apps, Custom Sticker Packs, and More" [truncated]
Article bodies were not visible and are not built.

## §5 Download links
"BeaconStack Prime for Android" / "BeaconStack Prime for iPhone / iPad". On hover a blue underline appears under the link (no motion).

## §6 Why BeaconStack Prime?
"Why BeaconStack Prime?" with nine items and yellow duck illustrations (placeholders): "Simple", "Private", "Synced", "Fast", "Powerful", "Open", "Secure", "Social", "Expressive". No descriptions were observed under the items.

## §7 Footer (columns)
- "BeaconStack Prime": "BeaconStack Prime is a cloud-based mobile and desktop messaging app with a focus on security and speed."
- "About": "About", "FAQ", "Privacy", "Press".
- "Mobile Apps": "iPhone/iPad", "Android", "Mobile Web".
- "Desktop Apps": "PC/Mac/Linux", "macOS", "Web-browser".
- "Platform": "API", "Translations", "Instant View".

## §8 Apps view (/apps/)
- "BeaconStack Prime Applications" / "BeaconStack Prime apps are open source and support reproducible builds. Anyone can independently verify that BeaconStack Prime apps you download from App Store or Google Play were built using the exact same code that we publish."
- "Mobile apps" / "BeaconStack Prime for Android" / "BeaconStack Prime for iPhone and iPad"
- "Desktop apps" / "BeaconStack Prime for macOS" / "BeaconStack Prime for Windows/Mac/Linux"
- "Web apps" / "BeaconStack Prime WebK" / "BeaconStack Prime WebA"
- "BeaconStack Prime Database Library (BPLib)" / "BPLib — a cross-platform client designed to facilitate creating custom apps on the BeaconStack Prime platform." / "BeaconStack Prime X for Android — a slick experimental BeaconStack Prime client based on BPLib."
- "Unofficial apps" / "Unigrid, a client optimized for Windows (based on BPLib)" / "BeaconStack Prime CLI for Linux" / "MarlowProto"
- "Source code" / "This code allows security researchers to fully evaluate our end-to-end encryption implementation. It is also possible to independently verify that BeaconStack Prime apps available on Google Play and App Store are built using the same code that we publish on GitHub."

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / scroll | Hero logo and duck illustration | None — static in every screenshot | unobserved | not recorded |
| 2 | Hover | "Apps" nav link | No visible change, no dropdown | unobserved | not recorded |
| 3 | Hover | "BeaconStack Prime for Android" link | Blue underline only, no motion | unobserved | not recorded |

Terminal note (do not fill §8A from it): the source CSS fades/scales a 3px underline on nav and download links (`opacity .2s ease-in-out, transform .2s ease-in-out`); other keyframes in the CSS belong to link-preview widget pages, not the home page.

## Responsive
Only desktop was checked; tablet and mobile are not verified. A simple narrow centred column that stacks the footer columns is acceptable.

## What Does Not Exist
Cookie banner, pop-ups, chat widget, login, forms, a nav dropdown, article pages, any verified animation.

## Build
One `index.html`, inline CSS and JS, two views (home and Apps) switched by the "Apps" and "Home" links. Logo and duck illustrations as inline SVG/CSS placeholders. Hover underline on the download links as a plain state change.

## Verify
- News headlines remain truncated; nine feature labels in the order above.
- Footer has five columns with the exact link lists.
- "Apps" opens the Apps view and "Home" returns; no `<video>`, no external requests.
