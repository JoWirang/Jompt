# PROMPT FINAL — Ridgeline 76 (#768, Lapa, batch 154)

Replika 1:1 homepage Ridgeline 76 (https://ridgeline76.example) + 5 sub-halaman, dari laporan inspeksi visual batch 154 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. PENTING: 41 elemen &lt;video&gt; ada di HTML mentah tapi TIDAK ADA video yang teramati berputar — jangan bangun video.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline76.example — dicek terminal 28 Nov 2026, homepage 171.857 byte, CSS 3 file, total 261.674 karakter (SvelteKit).
- Font: Inter (body), Gelica / Gelica Bold / Gelica SemiBold (display).
- Warna token: #f59e0b, #13834c, #28c840, #2a6942, #54b16c, #000, #fff, #181818, #f46800, #8b5cf6.
- Durasi & easing: duration-100/150/180/200/300/500/700/1000; --default-transition-duration:.15s (150ms); chat-shell-in .3s cubic-bezier(.22,1,.36,1) both; chat-shell-out .16s ease-out both; message-block-materialize .24s cubic-bezier(.16,1,.3,1); slack-message-in .52s cubic-bezier(.16,1,.3,1) forwards; slack-card-enter .72s cubic-bezier(.16,1,.3,1) .12s both; slack-dot-bounce .9s ease-in-out infinite; trusted-logo-rotation 28s linear infinite; marquee linear infinite; text-shimmer 2.4s linear infinite; caret-blink 1s step-end infinite; boot-progress-sweep 2.2s cubic-bezier(.33,0,.67,1) infinite; gradient 3s linear infinite; accordion .2s ease-out; preview-eye-blink .36s ease-in-out; secret-reveal .4s cubic-bezier(.16,1,.3,1) both; connector-flow 1.4s linear infinite; integration-pulse 1.2s ease-in-out infinite. Easing tersering: ease (85×), ease-in-out (14×), ease-out (9×), cubic-bezier(.22,1,.36,1) (8×), cubic-bezier(.16,1,.3,1) (7×).
- Breakpoint: Tailwind 40/48/64/80/96rem. Radius: .25rem, 18px, .625rem. Ukuran teks tersering: 8–15px; H1 text-5xl / sm:text-6xl, max-w 620px. prefers-reduced-motion: 6 aturan.
- 41 <video> di HTML mentah (muted, loop, playsinline, opacity-0; src slide1–4.mp4); 0 <iframe>; 0 "loader"; 4 "cookie"; 1 <h1> di HTML mentah ("Agents for your whole team").
- Folder cek terminal di ~/workspace/b154-work/cek/Ridgeline 76/; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Halaman putih bersih, konten tengah, section kartu, band CTA hitam, footer hijau terang (#28c840). Font Inter untuk body, Gelica untuk heading. Radius 18px. Header sticky.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Ridgeline 76 homepage (ridgeline76.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Do NOT build any video: 41 video elements exist in the raw HTML but none was observed playing.

HOMEPAGE (index.html):
- Sticky header: "Ridgeline 76" logo; "Workflow", "Pricing", "FAQ", "Careers", "Sign in"; black "Book a demo" button.
- Hero: H1 "Agents for your whole team"; subhead (summarised, marked as a summary): Ridgeline 76 is the AI workflow for shipping changes to production — design, code and review in one place; buttons "Get started" and "Book a demo"; email field with placeholder "hello@ridgeline76.example"; note "100 free credits · No credit card required"; labelled illustration panel "Large colourful illustration with overlapping avatar/face tiles. Panel instead of the image."; logo row "Trusted by / backed by: Y Combinator · a16z · Moonfire".
- "Your whole team, on every change" (H2) — four cards: Designers ("Design in context"), Product managers ("Spec it once"), Engineers ("Ship without the setup"), Reviewers ("Review with context") — each with the note "Card description not recorded in the observation report."
- "Every change in one place" (H2) — Slack-style panel: "#sparkles-daily", "sparkles-app PR #48 is ready for review", "Task checklist (items not recorded in the observation report)."
- "Chat is where work actually starts" (H2) — chat bubbles: user "Add a "Company" column"; Ridgeline 76 reply that it will add it; note "Chat bubbles as observed; full conversation text not recorded in the observation report."
- "From prompt to pull request" (H2) — three steps: "01 Describe the change", "02 Ridgeline 76 builds", "03 Review and merge".
- "Pricing" (H2) — four plans: Free "$0" ("Start for free"); Pro "$50 per user/month" ("Start Pro"); Team "$150 per user/month" ("Start Team"); Business "$250 per user/month" ("Talk to sales").
- "Frequently asked questions" (H2) — five collapsible questions (H3 in &lt;details&gt;), each answer the note "Answer not recorded — collapsed during observation.": "How is Ridgeline 76 different from coding agents like Claude Code or Cursor?"; "What do I get for $50?"; "Do you work with my repo and stack?"; "How do credits work?"; "Can I use Ridgeline 76 for personal projects?"
- "BACKED BY" logo row: Y Combinator · a16z · Moonfire.
- Black call-to-action band: "Your team’s next change is one message away" + "Get started" / "Book a demo" + email field.
- Observation note panel: "Video note (observation) — 41 video elements exist in the raw HTML (muted, loop, playsinline, hidden at opacity-0; files slide1–4.mp4), but no video was observed playing in the browser. No video is built here."
- Footer (green): logo "Ridgeline 76"; GitHub, X and LinkedIn; columns PRODUCT (Home, Workflow, Pricing, Compare, FAQ), COMPARE (Ridgeline 76 vs Claude, Ridgeline 76 vs Cursor, Ridgeline 76 vs Factory, Ridgeline 76 vs Codex), COMPANY (Careers, Brand, Shop), LEGAL (Privacy, Cookies, DPA, Security, Terms, Subprocessors), CONNECT (Support, API docs); "© 2026 Litmus Labs, Inc.. All rights reserved." (two periods after "Inc." as observed); large "Ridgeline 76" wordmark partly cut off at the bottom edge.
- Cookie dialog (white card, bottom-centre, on every page): heading "Choose how Ridgeline 76 uses data"; summarised text (essential storage keeps Ridgeline 76 secure and signed in; with permission, PostHog product analytics and masked session replay are used to improve the product; this can be changed at any time; links to the cookie policy and privacy policy); buttons "Options", "Accept all", "Accept analytics", "Reject". NO video, NO loader anywhere.

SUB-PAGES:
- pricing.html — NO H1; main heading "Pricing" is level 2. H2 "Pricing"; H3 "Credits" and "Enterprise". Copy: "Simple pricing that scales with your team"; "Start free with 100 credits. Upgrade when you're ready to ship more."; "Monthly / Annual (save 20%)" toggle, Monthly shown selected. Plans: Free "$0 per month" (100 free credits, 1 seat, Core features, Community support, "Start for free"); Pro "$50 per user / month" (Most popular; Everything in Free, Unlimited seats, Priority support, Advanced models, "Start Pro"); Team "$150 per user / month" (Everything in Pro, SSO/SAML, Dedicated support, Custom models, "Start Team"); Business "$250 per user / month" (Everything in Team, Custom deployment, SLA, Security review, "Talk to sales"). Below the cards: "Prices in US dollars. Credits are shared across your team and reset monthly." (the site's literal is "USD" — written descriptively here per Jo's currency decision; see §12) + "Annual billing saves 20%. Enterprise/custom pricing is available." Green footer + cookie dialog.
- about.html, blog.html, contact.html — IDENTICAL 404 pages: H1 "Page not found"; "This page does not exist or was moved."; button "Back to home"; header only; pink and blue face-like illustration panels at the left and right edges; no footer. Cookie dialog present.
- careers.html — H1 "Join Our Team"; H2 "About Ridgeline 76" and "Open Roles". Summarised copy: Ridgeline 76 is building "Lovable for large existing codebases" — an AI workflow for teams shipping changes to existing products; founded by Dan, who dropped out of University College London and previously worked with a collaborator/team named on the page (name not recorded in the observation report); raised $3.5M from Y Combinator, Moonfire Ventures and others. "Where we actually are:" a two-person team with paying customers, wide-open scope, no roadmap to execute against and no org chart to climb, judging output rather than tool usage, and working in real production code. Open roles: "We don't have any open roles right now. Check back soon." Green footer + cookie dialog.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b154-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Chat shell | animation .3s cubic-bezier(.22,1,.36,1) both sparkles-chat-shell-in ada di CSS | cubic-bezier(.22,1,.36,1) | terverifikasi |
| 4 | Pesan/kartu Slack | animation .52s cubic-bezier(.16,1,.3,1) forwards slack-message-in; .72s slack-card-enter ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 5 | Marquee/rotasi logo | animation 28s linear infinite trusted-logo-rotation; marquee linear infinite ada di CSS | linear | terverifikasi |
| 6 | Tombol/hover | duration-150/200/300 ada di CSS; default transition 150ms | tidak tercatat | terverifikasi |
| 7 | Video | 41 <video> di HTML mentah (muted, loop, playsinline, opacity-0; slide1–4.mp4); tidak ada video teramati berputar di browser | tidak tercatat | tidak terverifikasi |
| 8 | Gambar pending | 0 ter-decode, 18 pending, 1 tidak tersedia di tampilan pertama; sebagian besar ter-decode setelah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Cookie dialog | dialog cookie di semua halaman (terverifikasi observasi); 4 "cookie" di HTML mentah | tidak tercatat | terverifikasi |
| 10 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 12. H1 counts: 1/0/1/1/1/1 (index/pricing/about/blog/contact/careers).
