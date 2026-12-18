# SPESIFIKASI REPLIKA — Velora 87 (#759, Lapa, batch 152)

## 1. IDENTITAS
- Situs: Velora 87 — https://velora87.example
- Nomor: #759 (fase 2 Lapa)
- Folder: `lapa/Velora 87/`
- Judul tab homepage: "Velora 87 – The app people use to manage AI agents for work"
- Meta description (terminal): "Velora 87 AI is open source on CodeHub (MIT). Manage a team of AI agents to run your business, with org charts, budgets, governance and goals in one deployment."

## 2. RINGKASAN
Velora 87 adalah aplikasi untuk mengelola AI agent untuk kerja: org chart, budget, governance, dan goals dalam satu deployment, open source (MIT). Homepage menampilkan DUA varian di URL yang sama — Varian A (first load + reload) adalah observasi utama dan yang dibangun; Varian B (saat kembali setelah sub-page) dicatat lengkap di §12. Header sticky dengan announcement bar "We're hiring!". TIDAK ADA harga produk. TIDAK ADA cookie dialog, loader, atau video yang terlihat di browser. /pricing, /contact, /careers 404; /about dan /blog halaman nyata.

## 3. STRUKTUR NAVIGASI
- Header homepage: TETAP terlihat di atas viewport selama scroll (sticky/fixed). Announcement bar "We're hiring!" di paling atas hanya saat first load, lalu scroll menjauh; nav bar tetap. Logo "Velora 87" (kiri atas, dengan ikon Velora 87); nav "Product", "Solutions", "Resources", "Company"; kanan: ikon search dan tombol pill putih "Sign up".
- Header yang sama terlihat di /about, /blog, dan halaman 404.
- /pricing, /about, /blog, /contact, /careers semuanya resolve ke path yang sama dengan trailing slash "/".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #fafafa (teks), #22c55e (aksen hijau), #0a0a0a (latar gelap), #e5e5e5, #171717, #a8aeb2 (teks sekunder), #262626 (border), #9a958a, #737373, #ee79a1.
- Font (terminal): grotesk netral, grotesk rapat, monospace (nama font asli disamarkan).
- H1 di HTML mentah: class .hero-headline; font-family var(--font-serif), letter-spacing -.035em, warna var(--ink-t); font-size 60px desktop / clamp(2.25rem, 11.5vw, 3.75rem) mobile; weight 600; line-height .98; margin-top 124px desktop / clamp(4.5rem, 20vw, 6.5rem) mobile.
- Breakpoint (terminal): max-width 768px, 480px, 640px, 719px, 900px, 720px, 700px, 1200px, 1023px. Atribut data-theme="dark" di tag html.
- Variabel timing (terminal): --dur-short .2s, --dur-medium .4s, --t-micro .15s, --t-short .25s, --t-medium .4s; --ease-enter / --ease-out cubic-bezier(.2, .8, .2, 1); --ease-exit cubic-bezier(.4, 0, 1, .6).

## 5. URUTAN SECTION HOMEPAGE — VARIAN A (yang dibangun)
1. Hero: H1 "Your AI agents need a boss. That's you." Teks hero: "Velora 87 is the app people use to manage AI agents for work." Tombol/link: "Join the waitlist"; "or install the local version"; "open source on CodeHub (MIT)". Persegi gelap besar di bawah hero tampak kosong di screenshot; tidak ada elemen video atau pesan untuknya.
2. "The command center for your AI workforce" — "Run your AI team like a business. Every agent, goal, and dollar in one place."
3. "Velora 87 turns scattered AI work into a system" — "Hire the right agent for the job. No code. No wiring. No endless prompt tuning. Pick a role, set the goal, and let it run." Sub-item: "The first AI-native organization", "Agents", "Goals", "Costs", "The right agent for the job".
4. "Watch every agent, without watching over them" — "No runaway agents. No missed updates." (Ringkasan: aktivitas real-time, approve momen kunci, turun tangan hanya bila perlu.)
5. "Bring your own agent" — "Velora 87 brings structure to any AI agent. Your agents get an org chart, a goal, a budget, and a heartbeat. No lock-in. No vendor-specific skills."
6. "Stay within budget" — "When your agent hits its budget, it stops." (Ringkasan: pelacakan spend real-time, set dan enforce limit.)
7. "Velora 87 keeps a tight leash on AI spending" — tabel budget contoh (lihat §6).
8. "Your agent team, under one org chart" — CEO — Herald, CMO — OpenTalon, CTO — Codewright, COO — Clover, Frontend Eng — Caret, Backend Eng — Clover.
9. "Your agent team runs on heartbeats" — "Agents wake up on a schedule, check their work, and act." (Ringkasan: delegasi mengalir naik/turun org chart; penugasan tiket membangunkan agen.)
10. "Your agents' to-do list" — tiket "#1042 Deploy updated pricing page", "In Progress", "CTO".
11. "Governance for AI agents" — "Velora 87 makes agents safe by default." (Ringkasan: approval manusia, override, pause/terminate.)
12. "Your inbox, on autopilot" — "Your inbox is a job for an agent, not for you."
13. "From first ticket to final answer" — "We use Velora 87 to run support on Velora 87." Support lead dikutip (teks quote tidak tercatat — panel catatan saja).
14. "Velora 87 is open source" — "Velora 87 is free and open source." "MIT-licensed. Fork it, audit it, contribute back."
15. "Frequently asked questions" — 9 pertanyaan, termasuk "How is Velora 87 different from agents like OpenTalon or Clover Code?", "Can I use my existing agents?", "What happens when an agent hits its budget limit?", "Is Velora 87 open source?" (5 pertanyaan lain tidak tercatat di laporan.)
16. "Get started today" — baris "Your AI agents need a boss. That's you." (diulang sebagai teks biasa, BUKAN H1), perintah "$ npx velora87 onboard --yes", "Free", "Open source. Self-hosted. Interactive setup walks you through installation and first agent team. No Velora 87 account required. No agents installed automatically.", "Star on CodeHub", "Read the docs →".
- Footer: kolom "Product" (Overview, Connectors, Org Chart, Heartbeats, Governance, Budgets & Costs, Security, Tasks, Plans & Goals, Bring Your Own Agent, Skills & Extensions); "Solutions" (Overview, Who it's for, Coding Agents, Engineering, Support, Sales & Marketing, Operations, Finance); "Developers" (Integrations, Build a connector, Documentation, Installation, API reference, What is Velora 87?, Key concepts, Glossary, CodeHub, Contributing, License); "Resources" (Blog, Changelog, Open Source, Comparisons, Brand assets, Chat community, X / Twitter); "Company" (About us, Careers, Newsroom, Contact, Terms of Service, Privacy). Bawah: "© 2026 Velora 87 Labs, Inc. Open source. MIT License.", "Privacy", "Cookie settings", "Terms", "Brand", "CodeHub".

## 6. HARGA & STATISTIK
- TIDAK ADA harga produk, harga paket, atau harga mata uang di varian homepage mana pun; tidak ada halaman pricing (lihat §9).
- Satu-satunya angka uang adalah contoh budget agen di tabel biaya (kedua varian): "$0 / $60" (CEO, Herald), "$0 / $40" (CMO, OpenTalon), "$0 / $50" (CTO, Codewright), "$0 / $30" (COO, Clover), "$0 / $30" (Frontend Eng, Caret), "$0 / $30" (Backend Eng, Clover), "Total $0 / $240". Varian B juga menampilkan angka goal "$1mm ARR" di "Build the #1 AI note-taking app to $1mm ARR."

## 7. DETAIL HOMEPAGE
- Cookie dialog: TIDAK ADA di homepage (kedua varian), setelah reload, atau di sub-page. Footer hanya punya link "Cookie settings"; tidak ada teks banner cookie yang tampil. (Banner consent ada di HTML mentah — lihat §12.)
- Loader: TIDAK ADA — tidak ada spinner, pesan loading, atau teks loader di halaman mana pun.
- Video: TIDAK ADA / tidak bermain — tidak ada video, tombol play, kontrol video, atau pesan error video. Di Varian A, persegi gelap besar di bawah hero tampak kosong; tidak ada elemen video atau pesan untuknya. 1 elemen <video> ada di HTML mentah (lihat §12) — TIDAK dibangun sebagai video.
- Header sticky; announcement bar "We're hiring!" hanya saat first load.
- Reload: URL dan judul yang sama setelah reload; Varian A tetap tampil.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (heroHeadlineEnter) | .9s (.22s delay) | cubic-bezier(.22, 1, .36, 1) | terverifikasi |
| 2 | Latar hero (heroBgEnter) | 1.1s (80ms delay) | cubic-bezier(.22, 1, .36, 1) | tidak terverifikasi |
| 3 | Fade-in | .25s | tidak tercatat | tidak terverifikasi |
| 4 | Denyut titik / status (dotPulse / statusBlink) | 1.5s | ease-in-out | tidak terverifikasi |
| 5 | Marquee scroll (scroll-left / scroll-right) | 58s / 62s | linear | tidak terverifikasi |
| 6 | Tumbuh konektor (connectorGrow) | .3s | ease-out | tidak terverifikasi |
| 7 | Cascade masuk (cascadeIn) | .45s | ease-out | tidak terverifikasi |
| 8 | Header (sticky) | header sticky teramati di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 10 | Video (tour) | 1 <video> di HTML mentah (autoplay, muted, loop, playsinline, preload metadata); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tombol "Join the waitlist" / "or install the local version" / "open source on CodeHub (MIT)": presentasional.
- Perintah "$ npx velora87 onboard --yes": teks perintah, bukan input.
- Tabel budget contoh: angka budget agen, BUKAN harga produk.
- FAQ: 4 pertanyaan yang tercatat di laporan (dari 9); 5 lainnya tidak tercatat.

## 9. SUBPAGE
- /pricing — https://velora87.example (trailing slash ditambahkan): 404. Judul tab: "Page not found – Velora 87". H1: "This page wandered off." Teks: "The page you're looking for doesn't exist or has moved." Link/tombol: "Back to homepage", "or try searching". Tidak ada H2, tidak ada harga.
- /about — https://velora87.example halaman nyata. Judul tab: "About Velora 87 Labs, Makers of Velora 87 AI". Eyebrow: "COMPANY". H1: "Businesses run by agents, governed by humans." Intro: "Velora 87 Labs, Inc. builds the AI-native OS for work — where every person runs a team of agents, and humans stay in charge." H2: "Why we exist", "Careers", "Contact". Kutipan singkat: "We believe the defining companies of the next decade won't just use AI — they'll be run by it."; "Agents should be coordinated, accountable, and governed — not loose."; "We're a small team building the future of work." (Careers); "Talk to us." (Contact).
- /blog — https://velora87.example halaman nyata. Judul tab: "Blog — Velora 87 AI". H1: "Velora 87 blog". Subtitle: "Design and improve the agent teams you rely on for serious work." H2 featured: "Connectors: A new API for every app you already use."; "Your task page is now a conversation."; "Who Is Actually Using Velora 87? A Case Study on How We Run Velora 87."; "Now Your Velora 87 Has a Bank Account."; "When Your Agent Team Outruns Your Attention". Lalu H2: "All articles", "43 articles".
- /contact — 404, sama seperti /pricing (H1 "This page wandered off.").
- /careers — 404, sama seperti /pricing (H1 "This page wandered off.").

## 10. FOOTER
- Lihat §5. Kolom Product, Solutions, Developers, Resources, Company; bawah: "© 2026 Velora 87 Labs, Inc. Open source. MIT License.", "Privacy", "Cookie settings", "Terms", "Brand", "CodeHub".

## 11. ALUR PENGGUNA
- Hero → command center → sistem → watch → BYO agent → budget → org chart → heartbeats → to-do → governance → inbox → support → open source → FAQ → Get started → Footer.
- /pricing, /contact, /careers → 404 ("This page wandered off."); /about → halaman About; /blog → halaman Blog.

## 12. YANG BELUM PASTI
- TIDAK ADA harga produk di mana pun — tidak ada literal mata uang untuk dicatat; angka "$0 / $60" dkk adalah contoh budget agen, bukan harga.
- DUA VARIAN HOMEPAGE di URL yang sama: Varian A (first load + reload, ~05:57–05:59) dibangun; Varian B (saat kembali setelah sub-page, ~05:59) TIDAK dibangun — dicatat lengkap di sini: H1 "A team of agents for every person."; hero text sama ("Velora 87 is the app people use to manage AI agents for work."); tombol hero sama; H2: "Loved by builders."; "Manage business goals not pull requests."; "Everything you need to run a team of agents."; "Bring your own agent."; "Keep your agents aligned on the goal."; "Heartbeats keep the lights on."; "Know what every agent costs. Control what every agent spends."; "Every conversation traced. Every decision explained."; "Extensible, adaptable, open source."; "You're in charge."; "Frequently asked questions."; "Hire a team of agents in one command." Section: "Loved by builders." (testimoni: "OpenTalon is an employee, Velora 87 is the company." — Rhea Vale @rheavale; "This is awesome! This replaces my mission control" — JonnoGG; "Ok this blows everything out of the water! This is gonna be the interface of the future!" — nova @nova_x); "Manage business goals not pull requests." (langkah "01 Define the goal." — "Build the #1 AI note-taking app to $1mm ARR."; "02 Hire the team."; "03 Approve and run."); "Everything you need to run a team of agents." (fitur: Bring Your Own Agent, Org Chart, Goal Alignment, Cost Control, Ticket System, Governance); "Bring your own agent." (agen: Clover, Codewright, Lumen, Caret, Herald, OpenTalon, Pip, OpenQuill); "Keep your agents aligned on the goal." (mission chain "MISSION Make $1mm ARR with the #1 AI note-taking app", "PROJECT GOAL Ship collaboration features", "AGENT GOAL Implement real-time sync", "TASK Write WebSocket handler for document updates"); "Heartbeats keep the lights on."; "Know what every agent costs. Control what every agent spends."; "Every conversation traced. Every decision explained." (tiket "#1042 Deploy updated pricing page"; "Structured tickets", "Full trace", "Immutable audit log"); "Extensible, adaptable, open source." ("MIT-licensed. Fork it, audit it, contribute back."); "You're in charge." ("Approve hires. Approve strategy. Override anything."; "Pause." "Resume." "Override." "Reassign." "Terminate."); "Frequently asked questions." (9 pertanyaan yang sama seperti Varian A); "Hire a team of agents in one command." ("$ npx velora87 onboard --yes"; "Open source. Self-hosted. Interactive setup walks you through installation and first agent team. No Velora 87 account required. No agents installed automatically."; "Star on CodeHub", "Read the docs →"). Alasan perubahan varian tidak ditampilkan di halaman.
- HTML mentah yang diambil terminal menyajikan H1 Varian B ("A team of agents for every person.") — build tetap mengikuti Varian A sesuai observasi browser pertama + reload.
- 1 elemen <video> di HTML mentah (class .tour-video; autoplay, muted, loop, playsinline, preload metadata; sumber /videos/full-tour.webm) TIDAK terlihat sebagai video di observasi browser (Varian A hanya menampilkan persegi gelap kosong di bawah hero) — video TIDAK dibangun sebagai video; temuan ini dicatat di sini menunggu verifikasi Moy.
- 6× "cookie" di HTML mentah: tombol footer "Cookie settings" + section consent-banner "Cookie choice" ("Velora 87 uses analytics and advertising cookies to understand visits and sign-ups.") — banner tidak pernah tampil di browser.
- 0 "loader" di HTML mentah.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers — 404 punya H1 "This page wandered off.").
- §8A counts: 10 baris (2V/0B/8X); sel Durasi/Easing terisi: 16.
