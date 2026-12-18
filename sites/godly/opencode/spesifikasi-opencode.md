# SPESIFIKASI REPLIKA — Northbound House

- URL: https://northboundhouse.example
- JENIS SITUS: Landing page dev tool (Northbound House — open source coding agent, by Anomaly)
- Tanggal observasi: 27 Nov 2026 (13:53–13:55 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Northbound House
- URL: https://northboundhouse.example (tidak ada redirect di homepage)
- Judul tab homepage: "Northbound House | The open source coding agent for any model"
- Bahasa: Inggris.
- Jenis: landing page dev tool open source — coding agent untuk model apa pun.

## §2. PETA SITUS

- /pricing → REDIRECT ke https://northboundhouse.example (halaman Go); H1 "Low-cost models for everyone".
- /about → 404 (https://northboundhouse.example); H1 "Page not found" — template 404 arcade.
- /blog → 404 (https://northboundhouse.example); H1 "Page not found" — template 404 arcade identik.
- /contact → 404 (https://northboundhouse.example); H1 "Page not found" — template 404 arcade identik.
- /careers → 404 (https://northboundhouse.example); H1 "Page not found" — template 404 arcade identik.

## §3. PALET WARNA

- First load: latar GELAP (hitam, teks putih). Setelah reload dan kembali ke atas: latar TERANG (putih, teks hitam). Penyebab perubahan tidak terverifikasi — dibangun versi gelap (first load) + anotasi.
- Aksen: panel produk hitam; footer wordmark "Northbound House" outline besar.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif/mono di panel terminal; H1 hero "The open source coding agent".

## §5. LAYOUT UMUM

- TIDAK ada header atas konvensional dan TIDAK ada announcement bar.
- Kolom navigasi KIRI sempit (sticky/fixed): logo kotak kecil di atas, lalu "[1] Docs", "[2] Product", "[3] Data", "[4] Console", "[5] Models", "[6] Subscriptions", "[7] Enterprise", ikon GitHub di kanan atas.
- Tombol bundar hitam kecil "Hex, voice dictation" di kanan bawah homepage.
- Footer: navigasi sekunder "Community", "Changelog", "Press", "Brand", "Legal", "Language: English", "Status: Degraded performance", "System theme. Switch to Light", "View this page as Markdown"; copyright "©2026 Anomaly"; wordmark outline besar "Northbound House" (dapat di-drag hurufnya).
- TIDAK ada loader, cookie dialog, atau pop-up.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Hero (H1 + copy + 4 panel produk)
2. "Trusted by 22M+ developers" (logo strip)
3. "Products" (4 kartu: Desktop / Terminal / Mobile / SDK)
4. "What is Northbound House?" (10 fitur)
5. "Get started" (3 sub-heading)
6. "Bring your own subscription" (11 provider)
7. "Bring your own tools" (8 layanan)
8. "Open source" (statistik)
9. "Northbound House contributors" (grid avatar)
10. "CONSOLE" / "Everything you need for working with AI"
11. Footer (wordmark + navigasi sekunder)

/pricing → halaman Go (/console/go): banner + 2 plan + tabel model + FAQ + CTA. /about, /blog, /contact, /careers → SATU template 404 arcade identik.

## §7. PER SECTION

### Kolom navigasi kiri
- Logo kotak kecil di atas; "[1] Docs", "[2] Product", "[3] Data", "[4] Console", "[5] Models", "[6] Subscriptions", "[7] Enterprise"; ikon GitHub di kanan atas.
- Kolom tetap terlihat saat scroll — berperilaku sticky/fixed.
- Kontrol "Sound" muncul di kiri bawah halaman 404, bukan di homepage.

### Hero
- H1 (persis): "The open source coding agent".
- Copy hero (varian screenshot setelah reload): "Start with free models or bring any of 200+ providers. Northbound House works on your machine, and you can use it from your desktop, the terminal, your phone or your own code."
- Anotasi: ekstraksi teks first load memberi kalimat kedua yang berbeda — "Northbound House works on your machine, and you can use it with your own subscription or a free Northbound House account. No account needed. Works on any model, any device and any place." — varian mana yang live tidak dapat dipastikan; dibangun varian screenshot + anotasi varian first-load di §12.
- TIDAK ada tombol CTA hero terpisah. Tombol pertama di bawah hero adalah tombol produk: "Download for Linux", "Install", "Download", "Read docs".
- Empat panel produk hitam besar (panel berlabel, bukan video):
  - Desktop — jendela aplikasi dengan "Northbound House" dan "Ask anything, / for commands, @ for context…"
  - Terminal — "Build · Claude Opus 5.5" dan "esc interrupt"
  - Mobile — bola bertitik (dotted sphere)
  - SDK — kode: "import { Northbound House }", "from "@Northbound House/sdk"", "await using oc =", "await Northbound House.create()".
- Tema: first load gelap (latar hitam, teks putih); setelah reload, tampilan atas terang (latar putih, teks hitam). Penyebabnya tidak terverifikasi — dibangun versi gelap + anotasi.

### Trusted by 22M+ developers
- H2: "Trusted by 22M+ developers" — logo strip. Daftar yang terekstraksi terpotong: "NVIDIA, Cloudflare, Microsoft, GitHub, ByteDance, Revolut, Salesforce, C" — sisanya tidak terbaca di tampilan; dibangun hanya nama yang terbaca + anotasi.

### Products
- H2: "Products" — empat kartu:
  - "Desktop" — "Sessions, tabs, diffs, built-in browser, and extensions on macOS, Windows and Linux." — "Download for Linux", "More Desktop downloads".
  - "Terminal" — "A fast terminal UI that works in any shell, editor or remote server." — "Install".
  - "Mobile" — "Start, steer and approve sessions from your phone, wherever you are." — "Download".
  - "SDK" — "Drive Northbound House from your own scripts, CI jobs and tools." — "Read docs".

### What is Northbound House?
- H2: "What is Northbound House?" — "Northbound House is an open source coding agent. Use it in the desktop app, in the terminal, on your phone or your own device. It's fast, lightweight and always up to date — with new releases every week." — "Read the docs".
- Fitur (tautan): "Any model 200+ LLM providers through Models.dev, including local models", "Any device A desktop app, a terminal interface, a mobile app and an SDK for your tools", "Multi-session Start multiple agents in parallel on the same project", "Plugins Write plugins to hook into events and extend Northbound House with your own logic", "MCP servers Connect local and remote MCP servers to give agents new tools", "Custom agents Create specialized agents with their own prompts, models and tools", "Agent skills Teach agents reusable workflows with SKILL.md files", "Custom commands Turn repetitive tasks into slash commands you can run anytime", "Permissions Choose which actions run automatically and which need your approval", "Undo and redo Roll back recent changes to your files and conversation with /undo".

### Get started
- H2: "Get started" — "The easiest way to start is to download Northbound House and use the free models. No account needed. For more, bring your own subscription or use Northbound House Go."
- Sub-heading: "Download" — "Desktop, terminal or mobile."; "Use free models" — "Northbound House comes with a set of free models. No account needed."; "Add more models" — "Bring your own subscription, or use Northbound House Go's curated models from $10/month."

### Bring your own subscription
- H2: "Bring your own subscription" — "Use the subscriptions you already have. Log in with ChatGPT Plus or Pro or GitHub Copilot. Or use an Northbound House subscription."
- Provider: "OpenAI", "Google", "xAI", "DeepSeek", "Moonshot AI", "Alibaba", "Z.ai", "MiniMax", "Mistral", "Xiaomi", "Meta".

### Bring your own tools
- H2: "Bring your own tools" — "Connect the services you already use with MCP servers, hook into Northbound House with plugins, and teach agents your workflows with skills."
- Layanan: "GitHub", "Linear", "Figma", "Sentry", "Notion", "Slack", "Supabase", "Stripe".

### Open source
- H2: "Open source" — "With over 220,000 GitHub stars, 1,000+ contributors, and over 20,000 commits, Northbound House is used and trusted by over 22M developers every month."
- Statistik yang ter-render: "229K" GitHub stars, "1K+" Contributors, "22M" Monthly devs. Di tempat lain di halaman yang sama: "Star on GitHub , 229,286 stars" dan "1,102 contributors".
- Anotasi: angka bintang tampil sebagai "220,000", "229K", dan "229,286" di homepage yang sama; kontributor sebagai "1,000+" dan "1,102" — tidak direkonsiliasi; dibangun nilai settled (229K, 1K+, 22M) + anotasi.

### Northbound House contributors
- H3: "Northbound House contributors" — grid avatar/username, diawali "thdxr", "jayair", "fwang", "adamdotdevin", "iamdavidhill".
- Teks: "MIT licensed. Built in the open by Anomaly and 1,102 contributors.", "Star on GitHub", "Contribute".

### CONSOLE
- H2: "CONSOLE" / H3: "Everything you need for working with AI" — "High-quality inference for frontier and open-weight models, low-cost subscriptions with generous limits, and team controls like budgets, policies and SSO." — "Start for free".

### Footer homepage
- Navigasi sekunder: "Community", "Changelog", "Press", "Brand", "Legal", "Language: English", "Status: Degraded performance", "System theme. Switch to Light", "View this page as Markdown".
- Copyright: "©2026 Anomaly".
- Catatan wordmark (terpotong di tampilan): "Drag a letter to move it. With the keyboard, press Space to pick up a letter, the arrow keys to move" — sisanya terpotong dan tidak dilengkapi.
- Tombol "Hex, voice dictation".
- TIDAK ada alamat, email, atau nomor telepon di footer.

### /pricing → /console/go (halaman Go)
- Redirect: https://northboundhouse.example → https://northboundhouse.example
- Judul tab: "Go | Northbound House Console". H1: "Low-cost models for everyone".
- Banner: "NEW HUNGERG IS NOW AVAILABLE IN GO".
- "Go is a subscription that gives you and your team access to the best open-weight models with generous usage limits at a low-cost fixed monthly price."; "Works in Northbound House, Claude Code, Codex and Pi", "Top up credit if needed", "Cancel any time".
- Toggle: "INDIVIDUALS" / "TEAMS" (tidak diklik — harga Teams tidak terverifikasi).
- "GO $10 per month" — "Curated, affordable models", "Tested for agentic coding", "Generous limits and reliable access", "SUBSCRIBE TO GO".
- "GO PLUS $40 per month" — "Everything included in Go", "Higher limits and fewer interruptions", "Built for larger, demanding projects", "SUBSCRIBE TO GO PLUS".
- Tabel "Included models" dengan model termasuk "Gemini 4 Argon", "Kimi K3.1 Pro", "GLM-5.3", "Claude Haiku 5.5", "GPT-6 Luna", "Qwen3.8 Flash", "VIEW ALL 31 MODELS". Hanya 13 baris model pertama yang terbaca di teks — tabel lengkap tidak terverifikasi. Jumlah model tampil "32 models" di first load dan "31 models" di tampilan teks berikutnya — dibangun "31" + anotasi.
- "FREQUENTLY ASKED QUESTIONS" / "Quick answers" (termasuk "What is the difference between free models and Go?", "Can I top up credit?", "Can I cancel?", "Can I get a refund?") — jawaban tidak terverifikasi.
- "Start your subscription" — "Plans start at $10 a month, with generous limits on the best open-weight models from day one. Cancel any time." — "GET STARTED".
- Footer: "©2026 Anomaly. All rights reserved", "Degraded performance". Header: "CONSOLE", "MODELS", "SUBSCRIPTIONS", "TEAMS", "ENTERPRISE", "SIGN IN", "GET STARTED".

### /about, /blog, /contact, /careers — SATU template 404 arcade identik
- Judul tab: "Not Found | Northbound House". H1: "Page not found".
- Konten: gambar latar arcade terbengkalai — kabinet tengah bertuliskan "404" di layarnya, "ANOMALY" tertulis di sisinya, kabinet tertutup di kedua sisi, cahaya dari jendela tinggi. Dibangun sebagai panel deskriptif (BUKAN gambar).
- Navigasi kiri yang sama ("Docs", "Product", "Data", "Console", "Models", "Subscriptions", "Enterprise") dan tautan "Northbound House Home".
- Di /contact dan /careers juga ada kontrol berlabel "Arcade token. Press Enter to insert it into the machine." — tidak diklik; dibangun sebagai label non-aktif.
- Alt text gambar latar diawali "An abandoned arcade at night. One cabinet's screen still glows, reading 404, and a token lies on the" — terpotong di tampilan.
- TIDAK ada konten about, blog, kontak, atau careers yang terlihat.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Kolom navigasi kiri fixed/sticky | Scroll | Kolom navigasi kiri tetap terlihat di setiap posisi scroll | sidebar kiri position:sticky, height 100dvh (terverifikasi di CSS) | Terverifikasi |
| 2 | Statistik angka menganimasi saat render | Load | Di satu frame angka besar tampak tumpang tindih/garbled dan "36M" terlihat di mana nilai settled adalah "22M" | angka statistik memakai slot-stat reel (data-spinning, digerakkan JS); durasi spin tidak ada di CSS | Terverifikasi |
| 3 | Varian copy hero | Load | Dua varian kalimat kedua hero tidak dapat direkonsiliasi (screenshot setelah reload vs ekstraksi teks first load) | Tidak ditiming | BELUM terverifikasi |
| 4 | Perubahan tema gelap ke terang | Load | Homepage gelap saat first load dan terang setelah reload; penyebabnya tidak terverifikasi | tema mengikuti prefers-color-scheme (token gelap di CSS); override data-theme=light/dark; tidak ada durasi transisi tema di CSS | BELUM terverifikasi |
| 5 | Jumlah model "Included models" (32 vs 31) | Load | Jumlah model tampil "32 models" di first load dan "31 models" / "VIEW ALL 31 MODELS" di tampilan teks berikutnya | Tidak ditiming | BELUM terverifikasi |
| 6 | Angka GitHub stars (220,000 / 229K / 229,286) | Load | Angka bintang tampil berbeda di halaman yang sama dan tidak direkonsiliasi | angka stars tampil "229K" (rounded) dengan sr-only "229,286"; bukan animasi | BELUM terverifikasi |
| 7 | Tabel "Included models" lengkap | Scroll | Hanya 13 baris model pertama yang terbaca di teks; tabel lengkap tidak terverifikasi karena halaman tidak di-scroll di tab itu | Tidak ditiming | BELUM terverifikasi |
| 8 | Harga Teams (toggle INDIVIDUALS/TEAMS) | Klik | Toggle tidak diklik — harga Teams tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader, spinner, atau progress indicator yang terlihat | 0 "loader" di HTML mentah dan CSS | TIDAK ada |
| 10 | Cookie dialog / banner | Load | Tidak ada cookie dialog, pop-up, atau consent banner yang terlihat | 0 "cookie" di HTML mentah dan CSS | TIDAK ada |
| 11 | Announcement bar | Load | Tidak ada announcement bar di atas navigasi | tidak ada elemen announcement bar di HTML mentah | TIDAK ada |
| 12 | Video hero | Load | Tidak ada video yang terlihat di hero; hero berupa empat panel produk statis | 8 <video> di HTML mentah (4 demo card-hover + 4 still card-loops), muted+loop+playsInline, tanpa autoplay | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 6 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Kolom navigasi kiri sticky; tombol "Hex, voice dictation"; wordmark "Northbound House" yang dapat di-drag hurufnya (tidak diklik).
- Statistik angka menganimasi saat render (digit tumpang tindih/garbled di satu frame).
- Perubahan tema gelap → terang setelah reload (penyebab tidak terverifikasi).
- Toggle INDIVIDUALS/TEAMS, tombol subscribe, dan kontrol arcade token tidak diklik.
- TIDAK ada loader, cookie dialog, atau video hero.

## §9. ALUR

- Tidak ada alur yang terverifikasi (tautan, tombol, dan kontrol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman /about, /blog, /contact, atau /careers yang dimuat (semuanya 404 arcade).
- Tidak ada alamat, email, atau telepon di footer atau halaman 404.
- Tidak ada loader, cookie dialog, announcement bar, atau video hero.

## §12. YANG BELUM PASTI

- Varian copy hero: screenshot setelah reload berbunyi "…you can use it from your desktop, the terminal, your phone or your own code", sementara ekstraksi teks first load berbunyi "…you can use it with your own subscription or a free Northbound House account. No account needed. Works on any model, any device and any place." — mana yang live tidak dapat dipastikan.
- Perubahan tema: homepage gelap saat first load dan terang setelah reload/kembali ke atas; apakah reload, kontrol tema, atau tema sistem yang menyebabkannya tidak terverifikasi.
- Angka yang tidak direkonsiliasi: bintang GitHub "220,000" / "229K" / "229,286"; kontributor "1,000+" / "1,102"; jumlah model "32" vs "31" — dibangun nilai settled + anotasi.
- Tabel "Included models" lengkap, angka chart/allowance, dan harga Teams tidak terverifikasi (toggle tidak diklik, halaman tidak di-scroll di tab itu).
- Copy yang terpotong: paragraf hero di tampilan first load ("and you can us"), daftar logo "Trusted by" ("…Salesforce, C"), paragraf "What is Northbound House?", paragraf "CONSOLE", instruksi wordmark footer, teks kecil di bawah "404" pada layar arcade, dan alt text gambar 404.
- Gambar yang pending di capture pertama: logo provider/model di /pricing (11 gambar) dan latar arcade di /about — status akhirnya terverifikasi decoded di capture berikutnya, tapi detail avatar kontributor dan panel produk hanya terlihat pada resolusi screenshot.
- Isi di balik elemen yang tidak diklik: "Download for Linux", "Install", "Download", "Read docs", "SUBSCRIBE TO GO", "SUBSCRIBE TO GO PLUS", "GET STARTED", "SIGN IN", toggle INDIVIDUALS/TEAMS, "Language: English", kontrol tema, "Sound", "Hex, voice dictation", interaksi drag wordmark, kontrol arcade-token, dan semua tautan footer/navigasi.
- Durasi animasi tidak diukur.
