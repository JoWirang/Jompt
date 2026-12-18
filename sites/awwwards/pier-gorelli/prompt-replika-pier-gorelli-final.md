# Kestrel Studio Works — Freelance Web & AI Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds blueprint-style portfolio sites: huge grotesk headlines, hairline rulers, monospace labels and a scroll-pinned case carousel.

## Goal
Build a 1:1 replica of Kestrel Studio Works (fictional, https://kestrelstudioworks.example), a freelance web & AI developer in Saltmere working for creative agencies. One `index.html` with the homepage plus views for About, Blog, Contact and the custom 404. English copy verbatim.

## Rules
- Copy text verbatim. No prices, rates or currency anywhere.
- Warm paper background, near-black ink, vivid blue accent (buttons, caret, highlights), black loader and footer, grey sub-headings. Hex values are estimates.
- Heavy grotesk sans for display, monospace for labels and terminal lines. Generic font stacks only.
- Screenshots, the wireframe figure and topographic contours are CSS/SVG placeholders. No `<video>`, no external resources.
- The source has a black loader on first load; keep it short. No cookie dialog.

---

# Replica Specification

## §1 Identity
Kestrel Studio Works, freelance web & AI developer for creative agencies. English. Observed desktop 1919×998: homepage, /about, /blog, /contact, /pricing and /careers (both 404).

## §2 Header and ruler
Logo "KS." with "Kestrel Studio Works / WEB & AI DEV"; centre nav "01 Work 02 Services 03 About 04 Blog"; right: theme toggle, blue accent dot, "⌘K" button, black pill "Let's talk". A top ruler shows the scroll percentage.

## §3 Loader
Black screen: "KS." centred, "PLOTTING kestrelstudioworks.example" top left, "REV. 2026" top right, "HUMAN + MACHINE" bottom left, counting percentage bottom right; lifts away (0.9 s, delay 1.2 s).

## §4 Hero
Eyebrows "Kestrel Studio Works · FREELANCE WEB & AI DEVELOPER", "BASE CAMP · 41.20° N, 2.70° W · SALTMERE", pill "TAKING ON NEW CLIMBS". H1 "I do dev." then "Web & AI development for creative agencies, when the idea is hard to build." Labels "● HUMAN · WRITTEN BY HAND" and "◆ MACHINE · GENERATED · 19 TOKENS · 1674 MS". Sub-line "Mapping the hard terrain of the web since 1999. Now the map includes AI." Buttons "Send me the hard part →" and "See the work". Faint contour lines behind.

## §5 [01] Manifesto
"FIG. 01 · WIREFRAME → PRODUCTION". "Keep the idea. Change what gets in its way." Agencies bring the idea; the studio carries it through production intact.

## §6 [02] Selected Work
"CASE STUDIES AND FIELD REPORTS". Pinned carousel of four slides advanced by scroll:
1. 01 / 2026 "coachlarenvale.example, restyled" — "LAREN VALE · PSYCHOLOGIST AND COACH, SALTMERE" — "WORDPRESS · SAGE · GSAP · LENIS"; swatches "#f6f1ea", "#22282a", "#2f5f5b"; "Visit the site".
2. 02 / 2026 "A retail site drawn from one letter" — "RETAIL · THROUGH AN AGENCY" — "WORDPRESS · GSAP · LENIS".
3. 03 / 2026 "Image SEO that runs every day" — "MANUFACTURER · WORDPRESS" — "CODEWRIGHT CLI · MCP · SEARCH CONSOLE"; "niche-keyword-product-front.jpg", "alt ✓", "caption ✓", "$ codewright › seo-images", "Rename another".
4. 04 / 2026 "kestrelstudioworks.example, redesigned" — "OWN STUDIO · SALTMERE" — "ASTRO · GSAP · WEBGL"; "98 HOME", "99 BLOG"; "Read the case study". Bottom tabs "Plot / Build / Live" with progress bar.

## §7 [03] Services
"ALL SERVICES →". "Web development for agencies" (ASTRO, GSAP, WORDPRESS, DRUPAL); "AI for agencies" (CODEWRIGHT CLI, CUSTOM WORKFLOWS); "AI in products" (RAG, AI SDK).

## §8 [04] How I work with agencies
"UNDER NDA · ANONYMISED". "Your design on top. My code underneath." Steps "01 Brief", "02 Prototype", "03 Build", "04 Handover".

## §9 [05] From the blog
"ALL POSTS →". "09 JUN 2025 Creating a custom n8n Node for WordPress: managing Custom Post Types — AI IN PRACTICE"; "21 APR 2025 How to Build a Desktop Kubernetes Cluster with Turing Pi 2 - part 2 — DEV"; "15 APR 2025 … part 1 — DEV".

## §10 [06] Next
"30 MINUTES". "Tell me what you're building." Links "Book a 30-min call ↗", "Or send a brief".

## §11 Footer
Black. "Got a brief that needs to move?" "Let's talk." Columns SITE (Work, Services, About, Blog), ELSEWHERE (LinkedIn, GitHub, RSS), CONTACT (Send a brief, Book a call). "COOKIES 0 BANNERS 0 ADS 0", "PRIVACY SPEC · REV. 2026", "READ THE COOKIE POLICY →". "© 2026 Kestrel Studio Works · DESIGNED AND BUILT IN SALTMERE", "PRESS ⌥ G FOR THE GRID · ⌘K FOR EVERYTHING ELSE", "PRIVACY / COOKIES / ACCESSIBILITY". Giant outline "I do dev.".

## §12 Other views
- About: "Hi, I'm Kestrel Studio Works. Freelance web & AI developer in Saltmere, building for creative agencies since 2004." Facts "BASED Saltmere, Lunaria", "FROM Corvello, Lunaria", "MODE Remote · by project", "STATUS Taking on new projects". "[01] LONG STORY SHORT" "I built my first website with tables." / "Twenty-seven years later, I still care where every cell ends up." "[03] PRINCIPLES" "Accessible." "Superfast." "Just cool."
- Blog: "Field notes." "A web development & AI blog, written from real agency projects." Stats "ENTRIES 09", "WORDS 11,952", "SINCE 2024", "LAST ENTRY 09 Jun 2025". Filters "All 9, Dev 5, AI in practice 1, Reviews 1, Freelance 2".
- Contact: "Let's talk." "A brief, a call or a plain email. I reply within 24 hours, Monday to Friday." Facts "EMAIL hello@kestrelstudioworks.example", "REPLY Within 24h · Mon–Fri", live "LOCAL TIME", "STATUS Taking on new projects". Buttons "Write a brief ↓", "Book a 30-min call".
- 404: "✗ BUILD FAILED · SHEET 404 · EXIT 404", "This sheet was never drawn.", "The link is broken or the page moved during the redesign. The router has a few guesses." Terminal "$ GET /pricing", "✗ 404 route not found · 20 routes checked".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Loader | Count up, lift away | Verified | 0.9 s, delay 1.2 s |
| 2 | Load | Hero / contact caret | Typing caret blink | Verified | 1.1 s step-end, 4 times |
| 3 | Scroll | Selected Work | Pinned, slides advance | Verified | scroll-linked |
| 4 | Scroll | Ruler | Percentage climbs | Verified | scroll-linked |

## Responsive
Desktop only observed; stack columns under 900px.

## What Does Not Exist
No prices, no autoplay video, no self-advancing carousel, no cookie dialog, no individual blog articles, no sign-in.

## Build
One self-contained `index.html`, inline CSS/JS, hash-free view switching, `prefers-reduced-motion` respected (skip loader and pinning).

## Verify
Copy verbatim, no external requests, every view reachable.
