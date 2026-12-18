# VectorView Systems — Mac Mind-Map App Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds presentation-style app landing pages 1:1: full-screen colour slides, enormous heavy type, a persistent rounded sidebar and tilted cards revealed on scroll.

## Goal
Rebuild VectorView Systems (https://vectorviewsystems.example), a local mind-map app for macOS made by a student founder ("Remy"), as one self-contained `index.html`. The homepage is the main view; the Guides index (#/guides) and the "Mind mapping on a Mac" article (#/guide) are hash-routed views in the same file. English copy verbatim.

## Rules
- Copy text verbatim; keep "US$20". Do not invent the Why slide body, the other 47 guide titles, the six topic names or the article body.
- Keep the interaction model: sidebar links trigger a giant coloured pill transition into the next slide (not a plain jump); feature and FAQ cards are tilted white cards revealed one by one on scroll (not accordions); FAQ answers are visible.
- Headlines are very large, heavy, tight sans; body is small plain sans. Use system font stacks only. Large radii on sidebar and cards.
- Slide colours (visual estimates): Founder orange #FF6B1A, Why mustard #D9A800, Features coral #FF5A4E, Try it salmon #FF9E8A, Pay once blue #3B82F6, FAQ gold #F5C518; white sidebar and cards; black "Get VectorView Systems" button. "#658CFF" is only a label inside the editor demo, not a site colour.
- The founder photo is a colour-block placeholder. No preloader, no cookie banner, no video in the build. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
VectorView Systems — "a local mind-map app for macOS". Page opens at #founder. No account, no login, no checkout on site.

## §2 Sidebar (persistent, top left, white, rounded)
Logo "VectorView Systems"; links "Who made this?", "Think in connections", "Features", "Try it", "Pay once", "Questions", "Privacy & terms"; black button "Get VectorView Systems".

## §3 Founder (#founder, orange)
Word-by-word reveal: "Hi," then "Hi, I'm Remy. I built VectorView Systems for my own messy head." Line "A map's a living thing, and every idea deserves a proper home." Paragraph "Hi, I'm Remy — a student who got tired of linear notes. So I built VectorView Systems, a mind-mapping app that thinks the way I do." A tilted founder photo card ("ME (Remy) …") appears on scroll.

## §4 Overview map
Central blue node "VectorView Systems" with branch pills "Who made this?", "Think in connections", "Privacy & terms", "Questions", "Features"; clicking "Features" goes to #features; the hovered pill lifts with a soft shadow.

## §5 Think in connections (#why, mustard)
Giant white headline "Lectures are linear. Understanding isn't." — nothing else.

## §6 Features (#features, coral)
"The features I obsessed over." / "Made by Remy for visual learners." Five tilted white cards: "Keyboard friendly" — "Everything works from the keyboard. Tab through nodes, jump between branches, and never touch the mouse."; "A full page in every node" — "Every node opens into a full page for notes, checklists, and long-form writing."; "Equations & code" — "Write LaTeX equations and code blocks that actually look good."; "Images & links attached" — "Drop in images, links, and files — they live right where you need them."; "Folders for the chaos" — "Organise maps into folders, so the mess stays manageable."

## §7 Try it (#try, salmon)
"Go on, make a mess." / "This is a tiny slice of the real editor — the desktop app is the full thing." Mini editor on a white dotted canvas: "Study plan" (blue, selected) branching to "Lectures" (yellow), "Revision" (orange), "Exam" (pink); button "Auto layout"; colour panel "#658CFF" and "Size 16".

## §8 Pay once (#pricing, blue)
"Nobody likes subscriptions." Price card: "US$20 — One-time purchase", "No subscription. No hidden fees. Just VectorView Systems, forever.", "Built for macOS", "Every feature included", "Your maps stay yours", "Get VectorView Systems", "Download on the Mac App Store".

## §9 Questions (#faq, gold)
"Things you might be wondering." Eight tilted answer cards:
1. "Do I need an account or internet connection?" — "No VectorView Systems account or sign-in is required. You can make and edit maps and notes offline. A connection is needed for iCloud Drive or another synced folder, links you open, and App Store downloads or updates."
2. "Does VectorView Systems have its own cloud sync?" — "VectorView Systems has no developer-operated cloud or account. Choose an iCloud Drive or other synced folder and that provider syncs it; I do not receive a second copy of your maps."
3. "Where do my maps live?" — "Your map, notes and embedded images stay together in a .mindmap file in your library. Reveal it in Finder, copy it or back it up whenever you like. If you use more than one Mac, update VectorView Systems on each one before adding notes."
4. "What can I put in a map?" — "Add text, images, links, formulas and code to your map, or expand any node into rich notes with headings and checklists. Open notes in the full window when you need more space. PDF export can include both the map and its notes."
5. "Which computers are supported?" — "VectorView Systems works on Intel and Apple silicon Macs running macOS 13 or later. It is a Mac app, not an iPhone, iPad or Windows app."
6. "Is it a subscription?" — "No. VectorView Systems is a one-time purchase with no recurring fee. Updates arrive through Apple, but I cannot promise every future major version will be included forever."
7. "Does VectorView Systems use AI or collect analytics?" — "VectorView Systems focuses on mind mapping and note-taking and does not include AI features. It has no ads or developer analytics, and it never sends your maps or app usage to me."
8. "How do refunds work?" — "Apple reviews Mac App Store refund requests and decides eligibility. If VectorView Systems itself is not working as described, email me and I'll help."

## §10 Footer (below FAQ)
"Made by Remy for visual learners." "Popular guides": "Mind mapping on a Mac", "Mind maps for studying", "Long notes in mind maps", "No-subscription mind mapping", "Outliner app alternatives", "Whiteboard app alternatives". "Legal and contact": "Guides", "Email me", "Support", "Privacy policy", "Terms of use".

## §11 Guides index (#/guides)
"53 guides in 6 topics", search field and topic filter; only the six recorded titles are listed, with an honest note that the remaining 47 titles and topic names were not recorded.

## §12 Guide article (#/guide)
Title "Mind mapping on a Mac" and the marker "[article body not recorded verbatim during observation]".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Giant coloured pill transition between slides | sidebar click | verified, duration not recorded |
| 2 | Founder sentence reveals word by word (~5s) | load | verified |
| 3 | Feature / FAQ cards fan in one by one, tilted | scroll | verified |
| 4 | Founder photo card revealed | scroll | verified |
| 5 | Section-stepped scroll to the overview map | scroll | verified |
| 6 | Features heading fades to pale pink | scroll | verified |
| 7 | Map pill hover lift + shadow | hover | verified |
| 8 | Map node "Features" navigates to #features | click | verified |
| 9 | Feature card click | click | no visible change |
| 10 | Autoplay muted video | auto | not observed (not built) |
| 11 | Mini editor edit / Auto layout / colour picker | click | not tested |
| 12 | Guides search and topic filter | input | not observed in detail |

## Responsive
Not verified. Under 800px the sidebar becomes a top bar and cards stack untilted-light.

## What Does Not Exist
Forms on the homepage, popups, cookie banner, newsletter, login, cart, other prices, language switch, dark mode toggle, back-to-top.

## Build
One `index.html`, inline CSS/JS: full-screen slides, pill overlay transition, IntersectionObserver card reveals, word-reveal script, hash router for the guides views, live search filter.

## Verify
Six coloured slides in order; eight FAQ cards; "US$20" present; sidebar always visible; guides search filters the six titles; no external requests.
