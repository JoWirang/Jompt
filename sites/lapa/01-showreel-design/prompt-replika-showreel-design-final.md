# Signal Press Studio — Curated motion-design directory (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (UI design, interaction design, visual hierarchy, design systems, responsive design, accessibility). Rebuild the Signal Press Studio showreel archive (signalpressstudio.example) so it matches the source 1:1: layout, copy, numbers, colours, components, motion and behaviour, without adding, changing or "improving" anything.

## Goal
A curated, free discovery archive of motion-design showreels. Categories: Creative, Community, Social Media. Colours: white/black. Typeface: a clean humanist sans-serif (generic sans-serif stack). Observed 22 Nov 2026. All hex values are visual estimates.

## Rules
- Copy text verbatim. Do not paraphrase, change case or punctuation.
- Keep the source spelling "DES1GN" (with the digit 1), never "DESIGN".
- Do not change numbers: "Branding 27", "262 showreels", "15 added this week" are a 22 Nov 2026 snapshot.
- Add nothing: no extra sections, pages, buttons, forms, popups, cookie banner, newsletter, badges, eyebrow labels, marquees or arrow icons.
- Keep the interaction model: the hero is a clicked carousel (prev/next + dashes), not scroll-pinned. Filters are pills with counts, not dropdowns or accordions.
- Keep the page architecture (home + All + detail pages) and keep navigation in the left sidebar.
- Font weights were not recorded; do not invent specific weights.
- Original reels are copyrighted: use dark gradient stand-ins with similar mood.
- When unsure, pick the version closest to the source and list it under open questions.

---

# Replica Specification

## §1 Identity
Signal Press Studio — signalpressstudio.example — marketplace/directory of curated motion-design reels. Weekly curated, mostly static content: "Every week, we add fresh inspiration". English only. Light/dark toggle (moon/sun); the site defaults to the dark theme.

## §2 Site map
Multi-page. Home (/), All (/showreels/), Logo Animation (/logo-animation/), Resources (/resources/), About (/about/), Submit (/about/#submit). Sidebar category filters: 3D, 2D, Branding, Kinetic Type, Demo Reel, Motion, Stop Motion, Web Design, Product Animation. Each card links to its own detail page and to the creator's external video page. Build first: home + All + one detail page. No login, no paywall.

## §3 Colour and type
White background, black text in light theme; black pill CTA "Submit Signal Press Studio"; hero is a black video panel with ~16px radius; glass "▶ Watch" pill over the video. No other accent colour recorded. Small, functional type: filter pills, card titles, tags.

## §4 Layout
Two columns: a slim FIXED left sidebar next to a wide content column. Max width, side padding and section spacing were not recorded.

## §5 Sidebar (fixed, every page)
Logo "Signal Press Studio" above "DES1GN". Nav in order: "Discover" / "Launch Videos" / "Logo Animations", then "About", "Submit". Search "⌘K". Theme toggle (moon/sun). CTA black pill "Submit Signal Press Studio". Active-item styling not recorded.

## §6 Hero carousel
Large black rounded video panel. Reel title "Art Graft Reel 2026" with a "#1 Most Watched" badge and a glass "▶ Watch" pill. Round prev/next arrows ("Next" advances) and dash progress indicators. Slide #2 "Brymer Reel", slide #3 "Ricardo Lune Reel 2025". Auto-advances after more than 5 s. Poster first, muted, paused off-screen; reduced motion shows the poster.

## §7 Filter pills
Two labelled rows. Industry: "Branding 27", "Design 7", "Fashion 6", "Film 11", etc. Style: "3D 31", "Motion 1", "Stop Motion 5", etc. Clicking filters the grid.

## §8 Latest showreels
Heading "Latest showreels". Card pattern: title + category + style tags. Archive total "262 showreels", "15 added this week". Button "View 12 more showreels" appends cards instantly with grey placeholder squares while thumbnails load. Card hover shows no visible change.

## §9 Lists and footer
"Latest launch videos" (list) and "Latest logo animations" (list); item contents not recorded. Footer "Site Index" grouped by "Style", "Industry & Sound", "By Year". Copyright, legal and social links not recorded.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero slide change | click | "Next" swaps the slide instantly; dashes mark the position | Verified |
| 2 | Hero auto-advance | auto | #1 → #2 after > 5 s | Verified |
| 3 | Theme toggle | click | dark ⇄ light via moon/sun | Verified |
| 4 | Filter pills | click | grid filters by category/style | Verified |
| 5 | Card hover | hover | no visible change | Verified |
| 6 | Scroll | scroll | plain scroll, no pinning or parallax, sidebar stays visible | Verified |
| 7 | "View 12 more showreels" | click | cards appended instantly with grey placeholders | Verified |
| 8 | Load | load | no preloader, nothing moves while idle | Verified |
| 9 | Slide transition easing/duration | click/auto | not recorded | Not observed |

## Responsive
Observed on desktop only. On mobile the sidebar becomes a top bar and the "Submit Signal Press Studio" button stays visible there. Tablet layout not verified; do not guess.

## What Does Not Exist
No pricing (free archive), no cart, checkout, subscription, accounts, login or paywall. No audio, maps, 3D or third-party embeds on the home page. No popup, modal, cookie banner or newsletter. No form on the home page.

## Build
One HTML file with inline CSS and JS. Accessible carousel (tablist, labelled prev/next, keyboard), ⌘K search dialog that announces results, labelled theme toggle that persists the choice, filter pills that filter the grid. Gradient stand-ins for all video posters.

## Verify
- "DES1GN", "Art Graft Reel 2026", "#1 Most Watched", every pill count and "262 showreels" appear verbatim.
- Sidebar is fixed on desktop and becomes a top bar on mobile with Submit visible.
- Carousel works by mouse and keyboard; reduced motion disables auto-advance.
- No section, popup or element exists that is not listed above.
