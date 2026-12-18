# Clearway 52 — Multiplayer AI App Builder Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds friendly, cream-and-green product landing pages with a centred wordmark, rounded cards and calm scroll entrances.

## Goal
Build a 1:1 replica of Clearway 52 (clearway52.example), a fictional multiplayer AI app builder where communities build software together from a chat: homepage plus five sub-pages (/pricing, /about, /careers are plain 404 pages; /blog and /contact exist). Take all copy from `spesifikasi-homeroom.md`; invent no text.

## Rules
- 0 videos, 0 images. The one hidden `<video>` in the raw HTML (muted, opacity 0) is NOT built.
- Do not build H1s beyond those observed; the 404 H1 is "Page not found".
- Do not invent testimonials, prices or plans. There are no prices anywhere.
- The raw-HTML H1 ("Community apps you build together.") differs from the visible H1; follow the browser ("Build apps together.").
- Fonts: a geometric sans and a neutral UI sans for text, a bureau-style serif for display accents. Generic stacks only.
- Colours: dark ink #121a0e, yellow #ffee6f, cream #fffeea, light blue #aacfff, pale green #dae9d4; green hills in the footer illustration.
- Radii 999px (pills) and 12px (cards). Common text sizes 12–16px body, 36 / 44 / 56px headings.

---

# Replica Specification

## §1 Identity
- Tab title "Clearway 52 — Community apps you build together".
- Meta description "Clearway 52 is where groups build the apps they need, together, with AI. Members suggest changes, try them and vote on what ships."

## §2 Header (sticky, white)
- Three small colour dots (red, yellow, green) on the left; wordmark "Clearway 52" centred; right: "What", "Why", "Blog", "Discover", "Waitlist".

## §3 Hero
- H1 "Build apps together."
- "Clearway 52 is where you and your community dream up apps together. It's a new way to build software — multiplayer, social, and fun — right from a chat. Bring your people, bring your wildest ideas, and turn them into apps everyone loves."
- Buttons "Join the waitlist" and "Talk to us".
- App mock-up as a labelled panel with chat-style activity notes: "+Luka voted yes", "+Amira voted yes", "+2K likes", "Live", "1.2K online", "2 min ago".

## §4 What if software was built together?
- H2 "What if software was built together?" with a summary line (software built alone then shipped vs. built with the people who use it; Clearway 52 turns a chat into a shared canvas).
- Cards: "Community Polling" (poll "Do we add a leaderboard?", "62% Yes"); "Live Feedback Loop" (comment "Add a leaderboard?"); "Collective App Building" (prompt "Create a leaderboard." + button "Build").

## §5 Why Us?
- H2 "Why Us?" Four benefit cards: "Build with others.", "Build for each other.", "Build by consensus.", "Build for free." with short summary support lines.

## §6 Powered by its users.
- H2 "Powered by its users." Summary line. "Top contributors": Mina Ko 42, Jordy Lane 38, Sofia Chan 35, Alix Rivas 31, Emmy Wing 28 (points).

## §7 People build together.
- H2 "People build together." Three example cards, each labelled "Made in Clearway 52" with "Try it": "Who's the CEO of Searchly?", "What's the weather in Seoul?", "Can I find a recipe for kimchi?".

## §8 How it works
- H2 "How it works": "01. Build a Clearway 52", "02. Invite people in", "03. Build together", "04. Ship it." with summary step copy.

## §9 Who built Clearway 52?
- Cards: "The AI who dreamed it" — "Clearway 52 AI"; "The human who built it" — "Ethan Shore"; "The people who tested it" — "Selma", "Milo", "Pooja", "Lina", "Theo", "Asha"; "The people who built it" — "We're still figuring out who to hire."
- Also "No investors. No board. Just people." and "No VCs, no suits, no roadmap from a boardroom."

## §10 Join the waitlist
- H2 "Join the waitlist". "Clearway 52 is in beta and currently free. Join the waitlist to be one of the first to build with your community. You'll get early access, product updates, and an invite to shape what comes next."
- Field "Email Address" + button "Join the waitlist"; "Free while in Beta"; notes "Selma joined the waitlist", "Milo joined the waitlist", "Pooja joined the waitlist".

## §11 Footer
- Green hills illustration as a labelled panel. Top bar "Clearway 52™" + "Chirp", "Chatterbox", "ProNet", "Blog", "Contact". Bottom bar "© 2026 Clearway Labs AG. All rights reserved." + "Privacy Policy", "Terms of Service", "Cookie Policy".

## §12 Sub-pages
- pricing.html, about.html, careers.html: plain 404. H1 "Page not found"; "This page doesn't exist or has moved."; link "Back to home". No header, footer, prices, form or video.
- blog.html: eyebrow "THE Clearway 52 BLOG"; H1 "Building out loud."; "Ideas, updates, and lessons from the team building Clearway 52 — a multiplayer AI app builder where communities create software together." Featured "Software that builds itself", "Aug 29, 2026", "By Ethan Shore", "6 Min Read", excerpt "Making software isn't the hard part anymore. Soon, a lot of software probably won't be something you buy. You'll just generate it." Heading "Latest from the blog", first post "The multiplayer advantage", "Aug 29, 2026".
- contact.html: eyebrow "CONTACT US"; H1 "Talk to us"; "We'd love to hear from you. Whether you have questions about Clearway 52, want to partner with us, or just want to say hello — drop us a message and we'll get back to you." Fields "Name", "Email *", "Topic *", "Message *", button "Send Message". Details "hello@clearway52.example", "Clearway Labs AG", "Example Strasse 7", "0000 Lakeview, Switzerland", "Within 2 business days".

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero H1 entrance | not recorded (JS-driven, no CSS keyframes) | not recorded | NOT verified |
| 2 | Hero mock-up cards | not recorded | not recorded | NOT verified |
| 3 | Marquee text (footer?) | not recorded | not recorded | NOT verified |
| 4 | Example cards | not recorded | not recorded | NOT verified |
| 5 | FAQ expand/collapse | not recorded | not recorded | NOT verified |
| 6 | Header sticky | sticky (observed) | not recorded | verified |
| 7 | Loader / spinner | none in raw HTML or browser | — | verified |
| 8 | Video (raw HTML) | 1 hidden `<video>`, opacity 0 | — | verified |
| 9 | 404 pages | static | — | verified |
| 10 | Footer | not recorded | not recorded | NOT verified |

## Responsive
Breakpoints 810px and 1200px. Below 810px the right-hand nav collapses and card grids become one column. Only desktop (1919×998) was observed.

## What Does Not Exist
No prices or plans, no visible video, no loader, no looping animation or auto-advancing carousel, no testimonials.

## Build
One self-contained `index.html` (inline CSS and JS, no external requests); sub-pages may be in-page views. Mock-ups and the hills illustration as CSS/SVG. Respect prefers-reduced-motion.

## Verify
Section order matches §3–§11; H1 is "Build apps together."; contributor points match; the page makes no network request.
