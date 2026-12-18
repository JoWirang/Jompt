# Prompt Replika 1:1 — Ledgerly Co (ledgerlyco.example)

Replika situs Ledgerly Co (gabungan No. 393) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo dan kalimat yang terpotong, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Ledgerly Co (ledgerlyco.example)

- Nomor gabungan: 393 (DPS-500 #193)
- Sumber: Godly
- Jenis: Aplikasi team chat — orang dan AI agent berbagi satu ruangan chat.
- URL: https://ledgerlyco.example
- Diobservasi live: 27 November 2026 (batch 39, part 1). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Docs).
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Ledgerly Co
- Deskripsi: team chat tempat orang dan AI agent berbagi ruangan — agent diberi akses, terlihat bekerja, dan setiap perubahan direview sebelum dikirim.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://ledgerlyco.example
- Halaman kedua yang dibuka: Docs — https://ledgerlyco.example
- Navigasi atas: "Docs", "Blog", "Changelog", "Pricing", "Sign in", "Create a workspace".

## 3. Header & Navigasi

- Atas halaman: wordmark "Ledgerly Co" di kiri, lalu tautan "Docs", "Blog", "Changelog", "Pricing", "Sign in", dan tombol "Create a workspace".
- Di atas hero ada pil kecil "New" dan baris "Create your free workspace".
- Hover ("Docs", "Create a workspace", "Watch the launch film", masing-masing 2×): tidak ada perubahan terlihat.

## 4. Hero

- Hero hitam memenuhi tepi ke tepi, berisi grid padat wajah kartun hewan kecil yang berwarna-warni.
- Headline, verbatim: "The team chat where people and AI agents share the room."
- Subheading, verbatim: "Bring your agents into the conversation — give them access, watch them work, and review every change before it ships."
- Tombol: "Create a workspace" (pil hitam) dan "Watch the launch film" (pil berbingkai putih).
- Di hero juga ada label "Unmute the crowd" dan "Open crowd controls" — keduanya TIDAK diklik saat observasi, sehingga gerakan atau suara di baliknya tidak diuji.

## 5. Bagian Homepage

- Mockup chat dengan heading "The chat app where your AI agents work alongside you." dan "Ledgerly Co on desktop" (isi mockup lengkap di §6).
- "Agents are in the room." — "Bring your AI agents into your team's chat, and work with them where the conversation already happens." Empat fitur:
  - "Bring your own agent" — "Connect Claude Code, Codex, Cursor, or any MCP client — or run a hosted agent on Ledgerly Co"
  - "Give them real context" — "Agents see your docs, tasks, and history, so they can help with more than a single prompt."
  - "See them work" — "Watch an agent's terminal output, files, and progress live, without leaving the room."
  - "Review before it ships" — "Every change goes through review. Approve, ask for changes, or roll back in one click."
- "Built for teams shipping with agents." — "Everything is in Ledgerly Co: Docs, Tasks, and Channels are all part of one app, so you don't have to switch tools or copy between them." Tiga fitur:
  - "Write docs that stay current" — "Docs in Ledgerly Co"
  - "Tasks without the overhead" — "Tasks in Ledgerly Co"
  - "Channels that keep context" — "Channels in Ledgerly Co"
- "Who Ledgerly Co is for" — tiga kartu:
  - "Founders and product leads" — "Stay close to the work. See what agents are doing, and step in before small mistakes become big ones."
  - "Engineering leads" — "Keep the bar high. Every change is reviewed and tested before it ships."
  - "People who like their tools to talk to each other" — "Connect the tools you already use, and let agents move work between them."
- "See how it fits your stack." — logo/nama alat, verbatim berurutan: "Claude", "Codex", "Cursor", "opencode", "GitHub", "Linear", "Slack", "Notion", "Figma", "Zed", "Neovim", "MCP", "WebMCP", "Vercel", "Render", "Fly.io", "Railway", "Supabase".
- "We built Ledgerly Co because our team chat never kept up with our agents." — timeline tiga bagian:
  - "What we saw" — "Agents were doing the work, but the conversation was somewhere else." dan "The plan lived in one tool, the decisions in another, and the work in a third."
  - "The room" — "Ledgerly Co is a room for your team and your agents. Every doc, task, and message lives in one place, so nothing gets lost." dan "Agents work alongside you — visible, reviewable, and easy to steer."
  - "The launch" — "Now open to everyone" dan "Ledgerly Co is live now, with apps for macOS, Windows, and Linux, plus web and mobile."
- "Loved by teams who ship with agents." — empat testimoni:
  - "“Ledgerly Co feels like a communication tool from the future. The added transparency of working alongside your agents in real time has changed how I think about building products.”" — "Gabriel" (nama "Gabriel" tampil dua kali, sesuai yang terlihat)
  - "“Ledgerly Co is the first chat tool that feels like it was built for the way I actually work with AI —[cut off]"
  - "“I replaced three separate tools with Ledgerly Co Our team was smaller than before, but our output was hi[cut off]"
  - "“Ledgerly Co's agents are the most capable I've seen. They remember context, make smart decisions, and s[cut off]"
- "Frequently asked questions" (lihat §6).

## 6. Mockup Chat & FAQ

- Mockup chat, sidebar kiri — verbatim: "Ledgerly Co", "Workspaces", "acme", "Search", "Channels", "general", "agents", "ship", "product", "design", "random", "Direct Messages", "Atlas", "Hana", "Miguel", "Priya", "Yuki", "Rooms", "Product launches", "Q3 Roadmap", "Launch checklist".
- Mockup chat, isi pesan — verbatim, berurutan:
  - "Atlas" — "Atlas is working •••" — "Working on the launch checklist: 4 of 6 done."
  - "Ledgerly Co" — "agents"
  - "Atlas" — "Good call on the 50% discount — I'll keep the refund window at 30 days and cap it at 3 uses."
  - "Atlas"
  - "Miguel" — "Can you review the copy, Atlas?"
  - "Atlas" — "Done. Drafted the announcement post and saved it to your docs."
  - "Miguel" — "Looks good. Ship it."
  - "Atlas" — "Done. Posted to #ship."
  - "Atlas" — "Just added launch tracking to the analytics dashboard."
  - "Hana" — "Message #agents" — "Ledgerly Co is now live on Product Hunt — please check it out, and help spread the word!"
- FAQ — pertanyaan 01 TERBUKA saat observasi, jawabannya terlihat penuh, verbatim:
  - "01" — "Do agents see my private messages?" — "Your agents only see what you invite them to. Private messages and DMs stay private unless you explicitly share them with an agent. When you add an agent to a channel, it can see the messages in that channel — including its history — so it has the context it needs to help. You can remove an agent at any time, and you can set granular permissions for what it can access and what it can do."
- FAQ — pertanyaan 02–10 TERTUTUP (collapsed), jawabannya tidak terlihat di layar dan TIDAK dikutip di sini — BELUM TERAMATI:
  - "02" — "Can I invite my team?"
  - "03" — "What happens to my data?"
  - "04" — "Is there a free plan?"
  - "05" — "Can I run my own agent?"
  - "06" — "How are agents billed?"
  - "07" — "Can Ledgerly Co replace Slack?"
  - "08" — "How do I migrate from Slack?"
  - "09" — "Does Ledgerly Co work on mobile?"
  - "10" — "Can I use Ledgerly Co offline?"
- Di bawah FAQ: "Still curious?" — "Read the docs or drop us a line." — tautan "Read the docs" dan "Talk to us".

## 7. Footer

- Panel footer hitam dengan ajakan akhir: "The fastest way to see if Ledgerly Co fits is to try it." — tombol "Create a workspace" — "Get started in minutes. No card required."
- Kolom tautan footer, verbatim: "Docs", "Developers", "Blog", "Changelog", "Pricing", "Download apps", "About", "Contact", "Privacy", "Terms", "Ledgerly Co", "Sign in".
- Baris copyright, verbatim: "©2026hilos" [tanpa spasi, sesuai yang tampil].
- Di ujung bawah ada wordmark raksasa "Ledgerly Co".

## 8. Animasi & Interaksi

- Tidak ada animasi yang terverifikasi di situs ini — situs jujur statis dalam observasi ini.
- Kerumunan wajah hewan: tangkapan layar 10 detik berselang menunjukkan wajah-wajah di posisi yang identik — tidak ada gerakan otomatis yang terukur. "Unmute the crowd" dan "Open crowd controls" tidak diklik, sehingga gerakan/suara di baliknya tidak diuji.
- "Atlas is working •••": tiga titik terlihat di setiap tangkapan layar tanpa perubahan antar tangkapan yang berselang beberapa detik — tidak ada animasi titik yang terukur.
- Load: tidak ada fade masuk atau gerakan yang terukur di kedua load — hero lengkap di tangkapan pertama. Gambar kerumunan masih memuat di tangkapan pertama (140 dilaporkan pending) dan selesai tak lama setelahnya, dengan 309 gambar ter-decode di tampilan berikutnya — itu pemuatan gambar, bukan animasi.
- Scroll: section sudah terlihat penuh setelah tiap langkah scroll; fade scroll-reveal tidak tertangkap dengan durasi terukur.
- Hover ("Docs", "Create a workspace", "Watch the launch film", masing-masing 2×): tidak ada perubahan terlihat.
- Tidak ada gerakan lain yang terlihat di homepage.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Otomatis kerumunan wajah hewan | Homepage, hero ("Unmute the crowd" / "Open crowd controls" TIDAK diklik → gerakan/suara di baliknya tidak diuji) | BELUM TERAMATI (posisi identik di screenshot 10 detik berselang — statis) | tidak tercatat |
| 2 | Otomatis "Atlas is working •••" | Mockup chat, pesan Atlas | BELUM TERAMATI (tiga titik tidak berubah antar screenshot — tanpa animasi terukur) | tidak tercatat |
| 3 | Load: fade masuk / gerakan | Load, homepage | BELUM TERAMATI (tidak ada fade masuk / gerakan terukur di kedua load) | tidak tercatat |
| 4 | Scroll: scroll-reveal fade | Scroll, semua section | BELUM TERAMATI (section sudah terlihat penuh setelah tiap langkah scroll — scroll-reveal fade tidak tertangkap) | tidak tercatat |
| 5 | Hover "Docs" / "Create a workspace" / "Watch the launch film" | Hover 2×, nav + hero | BELUM TERAMATI (tidak ada perubahan terlihat) | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 5.

## 9. Warna & Tipografi

- Hero hitam dengan grid padat wajah kartun hewan kecil berwarna-warni pastel dan terang; teks headline dan body putih di atas hitam; pil kecil "New" putih; pil "Create a workspace" hitam dan pil "Watch the launch film" berbingkai putih.
- Sisa halaman berlatar putih pudar (off-white) dengan teks hitam dan teks body abu-abu lembut; kartu fitur putih dengan bingkai tipis pucat; blok aksen kuning lembut, hijau mint lembut, dan pink lembut; footer hitam dengan teks putih dan wordmark raksasa "Ledgerly Co" putih.
- Huruf polos dan membulat, headline besar tebal, teks body reguler lebih kecil.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Docs

- URL: https://ledgerlyco.example — "Docs · Ledgerly Co". Dimuat sekaligus, tampil penuh, tidak ada animasi yang teramati; halaman statis.
- Teks terlihat, verbatim: "Ledgerly Co"; "Docs"; "Developers"; "Blog"; "Changelog"; "Sign in"; "Getting started"; "Agents 101"; "Connect your own agent"; "Share from your terminal"; "WebMCP in Ledgerly Co"; "The Ledgerly Co API"; "Automations"; "Hosted vs local agents"; "Repo and folder scope"; "Getting help"; "Docs"; "Copy page"; "How Ledgerly Co works — from your first channel to agents shipping through review."; "Getting started"; "Sign up, create a workspace, and start your first channel."; "Agents 101"; "Add an agent to a room, work with it there, and review every change it proposes."; "Connect your own agent"; "Point Claude Code, Codex, Cursor, opencode, Antigravity, Hermes, or any MCP client at your workspace." [cut off]; "Share from your terminal"; "Let Claude Code, Codex, or Cursor read and post in your workspace as you." [cut off]; "WebMCP in Ledgerly Co"; "Connect a browser agent to your signed-in workspace, and use the same Docs, Tasks, rooms, and permis[cut off]"; "The Ledgerly Co API"; "Act in your workspace from any script, CLI, or agent — REST over a personal token, documented for ma[cut off]"; "Automations"; "Let a channel act on its own — reply to patterns, run on a schedule, react to PRs, and hand work to[cut off]"; "Hosted vs local agents"; "Where an agent runs — on Ledgerly Co, on your own machine, or on your own cloud account."; "Repo and folder scope"; "Per-channel repo scope and the exact boundaries for hosted and local agents."; "Getting help"; "Where to ask questions, report bugs, and share feedback."; "Ledgerly Co"; "©2026hilos"; "Docs"; "Developers"; "Blog"; "Changelog"; "Pricing"; "Download apps"; "About"; "Contact"; "Privacy"; "Terms".
- Animasi di halaman ini: tidak ada yang teramati.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba, tidak ada tombol like/aksi yang diklik.
- Kerumunan wajah hewan (309 gambar) di build dibuat sebagai grid kotak placeholder berwarna-warni tanpa gambar — gambar asli tidak bisa dipakai di file mandiri; jumlah kotak di build tidak mengklaim sama dengan 309.
- "Unmute the crowd" dan "Open crowd controls" di build tidak berfungsi (data-dead) — keduanya tidak diklik saat observasi, jadi perilaku di baliknya tidak diketahui.
- "Watch the launch film" di build tidak memutar video (tanpa elemen video/audio di build).
- FAQ dibangun dengan pertanyaan 01 TERBUKA (jawabannya terlihat) dan pertanyaan 02–10 TERTUTUP — jawaban 02–10 tidak dikarang.
- Tiga testimoni yang terpotong [cut off] ditampilkan terpotong persis seperti di laporan, tidak dilengkapi.
- Build hanya mencakup homepage; halaman Docs didokumentasikan di §10, tidak dibangun sebagai halaman terpisah.
- Nilai CSS terukur (reveal 450ms, typing-dot 1300ms, crowd 90/260/320ms) hanya tercatat di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari kode situs, tetapi tidak satu pun teramati secara visual, sehingga semua durasi §8A tetap "tidak tercatat" dan build statis (tanpa animasi titik, tanpa gerakan kerumunan, tanpa scroll-reveal).

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- KONTRADIKSI (dicatat jujur kedua sisinya, tidak didamaikan): kode CSS situs MENGANIMASI titik "Atlas is working •••" (`.typing-dot` 1300ms infinite, delay 150/300ms per titik) dan MEMILIKI gerakan kerumunan (transisi tiap gambar 90ms transform + 260ms filter, keyframes `crowd-poke` 320ms) serta sistem scroll-reveal (`.reveal` 450ms, delay 0–420ms) — tetapi observasi browser melihat titik tidak berubah antar screenshot, kerumunan statis di posisi identik 10 detik berselang, dan tidak menangkap fade scroll-reveal. Kemungkinan: titik sedang di fase datar keyframes atau terlalu halus untuk tertangkap screenshot; gerakan kerumunan berbasis interaksi (poke / crowd controls) yang tidak diklik. Status §8A tetap BELUM TERAMATI karena observasi tidak melihatnya; nilai kode hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Token `.01ms` di CSS BUKAN durasi nyata — berasal dari override `@media (prefers-reduced-motion: reduce)` yang mematikan animasi; jangan dipakai sebagai durasi.
- Tidak ada banner cookie dan tidak ada pop-up yang muncul di situs ini selama observasi.
- Jawaban FAQ 02–10 tidak teramati karena jawaban tertutup (collapsed) — tidak dikarang di sini.
- Kalimat-kalimat Docs yang bertanda [cut off] tidak dilengkapi — BELUM TERAMATI.
- Teks "New" di mockup chat juga muncul sebagai label antarmuka kecil di mockup (lihat §3 laporan) — tidak ditambah di luar yang tercatat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://ledgerlyco.example — dicek terminal 27 Nov 2026, homepage 138.359 byte (HTTP 200), platform Next.js (chunk SvelteKit-style `/_next/static/immutable/chunks/`).
- File CSS (total 265.912 byte): `2a3ec84kmhhp4.css` — 4.361 byte (@font-face + variabel font); `13ftfpxuavcsn.css` — 261.017 byte / 261.005 karakter (Tailwind + gaya kustom situs); `11-_bopsdndcr.css` — 534 karakter (@font-face `marketingDisplay` / Fraunces). Inline `<style>`: 0 blok. Inline `style=`: 297 atribut — kaya durasi (lihat bawah).
- Variabel durasi: `--duration-fast: .12s` = 120ms; `--duration-base: .18s` = 180ms; `--duration-slow: .24s` = 240ms; `--duration-page: .32s` = 320ms.
- Durasi & easing (terukur dari CSS):
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | `.reveal` (scroll-reveal: opacity + transform, geser 14px section / 6px chat mockup) | **450ms** (`.45s`), delay 0–420ms (0/60/80/90/120/140/160/180/220/260/320/360/420ms) | `var(--ease-out)` | 13ftfpxuavcsn.css + inline |
  | `.typing-dot` (titik "Atlas is working •••": opacity 0,3 ↔ 1) | **1300ms** (`1.3s`), infinite, delay 150ms / 300ms per titik | `var(--ease-in-out)` | 13ftfpxuavcsn.css + inline |
  | Gambar kerumunan wajah hewan (`<img>`, `--login-crowd-size: 116px`) | **90ms** transform + **260ms** filter (14×), `transform-origin: 50% 72%` | transform `cubic-bezier(0.2, 0, 0, 1)`, filter `ease` | inline `style=` |
  | `.crowd-poke` (goyang rotate −5°/4°/−2°) | **320ms** (`.32s`) | `var(--ease-in-out)` | 13ftfpxuavcsn.css |
  | `.wordmark-char` (huruf wordmark footer "Ledgerly Co" per huruf) | **380ms** (`.38s`), delay 0–280ms per huruf (0/40/80/120/160/200/240/280ms), `font-size: 250`, `letter-spacing: -0.07em` | `cubic-bezier(.16, 1, .3, 1)` | 13ftfpxuavcsn.css + inline |
  | `.breathe` (label "working") | **2000ms** (`2s`), infinite (opacity 1 ↔ 0,6) | `var(--ease-in-out)` | 13ftfpxuavcsn.css |
  | `home-rise` (entrance homepage: opacity 0 + blur 5px + naik 8px, scale .985) | **320ms** (`var(--duration-page)`) | — | 13ftfpxuavcsn.css |
  | `landing-enter` | **550ms** (`.55s`) | `cubic-bezier(.16,1,.3,1)` | 13ftfpxuavcsn.css |
  | `anim-fade-in` / `-up` / `-down` / `-left` / `-right` / `anim-scale-in` | **180ms** (`var(--duration-base)`) | — | 13ftfpxuavcsn.css |
  | `anim-shake` | **280ms** (`.28s`) | — | 13ftfpxuavcsn.css |
  | `anim-shimmer` | **1800ms** (`1.8s`), infinite | — | 13ftfpxuavcsn.css |
  | `anim-jump-flash` | **2000ms** (`2s`) | — | 13ftfpxuavcsn.css |
  | `home-art-enter` / `home-art-exit`, `pane-expand` | **240ms** (`var(--duration-slow)`) | — | 13ftfpxuavcsn.css |
  | `pane-collapse` | **180ms** (`var(--duration-base)`) | — | 13ftfpxuavcsn.css |
  | `nav-old/new-push/pop`, `mobile-tab-bar-in/out` | **320ms** (`var(--duration-page)`) | — | 13ftfpxuavcsn.css |
  | `loading-art-pulse` / `-float` / `-sway` | **2100ms** / **2400ms** / **2700ms**, infinite | — | 13ftfpxuavcsn.css |
  | `celebrate-glow` / `celebrate-pop` | **1400ms** / **500ms** | — | 13ftfpxuavcsn.css |
  | `reaction-in` | **180ms** (`.18s`) | — | 13ftfpxuavcsn.css |
  | `caret-blink` | **1050ms** (`1.05s`), `step-end`, infinite | `step-end` | 13ftfpxuavcsn.css |
  | `pulse-bright` | **1800ms** (`1.8s`), infinite | — | 13ftfpxuavcsn.css |
  | `step-rise` | **220ms** (`.22s`) | — | 13ftfpxuavcsn.css |
  | `working-orbit` | **1450ms** (`1.45s`), infinite | — | 13ftfpxuavcsn.css |
  | `run-settle` | **200ms** (`.2s`) | — | 13ftfpxuavcsn.css |
  | `call-reaction-float` | **1600ms** (`1.6s`) | — | 13ftfpxuavcsn.css |
  | `dictation-bar` | **900ms** (`.9s`), infinite | — | 13ftfpxuavcsn.css |
  | `onboarding-enter` | **180ms** (`.18s`) | — | 13ftfpxuavcsn.css |
  | Token `.01ms` (4×) | **BUKAN durasi nyata** — dari `@media (prefers-reduced-motion: reduce) { transition-duration: .01ms !important; animation-duration: .01ms !important }` | — | 13ftfpxuavcsn.css |
- Easing: `ease` 104×, `linear` 9×, `cubic-bezier(.16,1,.3,1)` 4× + 1×, `cubic-bezier(.4, 0, .2, 1)` 2×, `cubic-bezier(0, 0, .2, 1)` 1×, `cubic-bezier(.4, 0, .6, 1)` 1×, `cubic-bezier(.45, 0, .2, 1)` 1×, `cubic-bezier(.38,.7,.125,1)` 1×, `step-end` 1×. `--ease-out: cubic-bezier(0, 0, .2, 1)` dan `cubic-bezier(.16, 1, .3, 1)` (dua definisi, kustom menimpa); `--ease-in-out: cubic-bezier(.4, 0, .2, 1)` dan `cubic-bezier(.45, 0, .2, 1)`.
- Keyframes (42 nama): `loading-art-pulse`, `loading-art-float`, `loading-art-sway`, `pane-expand`, `pane-collapse`, `anim-fade-in`, `anim-fade-in-up`, `anim-fade-in-down`, `anim-fade-in-left`, `anim-fade-in-right`, `anim-scale-in`, `anim-shake`, `crowd-poke`, `anim-shimmer`, `anim-jump-flash`, `home-rise`, `home-art-exit`, `home-art-enter`, `mobile-tab-bar-out`, `mobile-tab-bar-in`, `nav-old-push`, `nav-new-push`, `nav-old-pop`, `nav-new-pop`, `landing-enter`, `celebrate-glow`, `celebrate-pop`, `breathe`, `typing-dot`, `reaction-in`, `caret-blink`, `pulse-bright`, `step-rise`, `working-orbit`, `run-settle`, `call-reaction-float`, `dictation-bar`, `onboarding-enter`, `spin`, `pulse`, `enter`, `exit`. Isi kunci: `typing-dot { 0%, 70%, to { opacity: .3 } 35% { opacity: 1 } }`; `breathe { 0%, to { opacity: 1 } 50% { opacity: .6 } }`; `crowd-poke { 0%, to { rotate: none } 25% { rotate: -5deg } 55% { rotate: 4deg } 80% { rotate: -2deg } }`; `home-rise { 0% { opacity: 0; filter: blur(5px); transform: translateY(8px) scale(.985) } to { opacity: 1; filter: blur(); transform: translateY(0) scale(1) } }`.
- Font: `Source Serif 4` 7× (+ Fallback 2×), `Fraunces` 4× (+ Fallback 2×), `GeistSans` / `GeistMono` 2×, `marketingDisplay` 2× (+ Fallback 2×, @font-face dari file `fraunces-s.p.2hl20_m9wfrdr.woff2`), `var(--font-geist-sans)` 2×, `var(--font-geist-mono)` 2×, ui-monospace / SFMono-Regular / Roboto Mono / Menlo / Monaco / Liberation Mono / DejaVu Sans Mono / Courier New / monospace.
- Warna (hex, 366 unik; utama): `#141510` 14× (teks hampir-hitam), `#F1F2EE` (latar off-white, dari HTML), `#6A6C62` (abu-abu teks sekunder, dari HTML), `#4cb782` 40× (hijau), `#fbfbf9` 22×, `#abab9c` 16×, `#e0a93b` 16× (kuning), `#7c7c67` 15×, `#e40014` 14× (merah), `#ff6568` 14×, `#ede7db` 8×, `#070707` 8×, `#fcfcfc` 8×, `#1d1d16` 7×, `#e1791b` 6×, `#f6f1eb` 6×, `#C98A1E` (kuning "working", dari HTML), `#fff` 19×, `#0000` 44× (transparan).
- Breakpoint: 40rem (640px) 2×, 48rem (768px) 7×, 64rem (1024px) 2×, 80rem (1280px) 2×, 96rem (1536px) 1×, 767px 5×, 768px 1×; total 44 blok @media.
- Radius: `0` 4×, `9999px` 3×, `.25rem` 3×, `28%` 3×, `var(--radius)` 3×, `var(--radius-2xl)` 2×, `calc(var(--radius) + 8px)` 2×, `.375rem` 2×, `1.75rem` 1×, `1.375rem` 1×, `2px` 1×, `5px` 1×, `1.5rem` 1×, `2rem` 1×, `2.25rem` 1×, `1px` 1×.
- Ukuran teks: `.6875rem` 9×, `.875rem` 6×, `.85em` 4×, `1.0625rem` 3×, `1.4375rem` 2×, `.75rem` 2×, `22px` 2×, `1rem` 2×, `clamp(1.7rem, 4vw, 2.8rem)` 1× (hero), `clamp(1.9rem, 4vw, 3rem)` dan `clamp(2.6rem, 6vw, 4.5rem)` (dari HTML inline), `9px`–`24px` (masing-masing 1×), `2.6rem` 1×.
- H1 / container / grid: 2 aturan h1 (`h1, h2, h3, h4, h5, h6 { font-size: inherit; font-weight: inherit }` dan `text-wrap: pretty` — ukuran H1 diatur per elemen lewat clamp di HTML); `.container` 6×, `.grid` 1×, `.grid-cols-1/2/3/4/7/8`, `.col-span-7`, `.columns-2`; max-width konten `1100px` dan `1400px` (`max-w-[1100px]` / `max-w-[1400px]` di HTML).
- Kaitan dengan §8A (393, 0/5): #1 kerumunan (teramati statis; "Unmute the crowd" TIDAK diklik) — kode MEMILIKI gerakan kerumunan (transisi tiap gambar 90ms transform + 260ms filter, keyframes `crowd-poke` 320ms), gerakan berbasis interaksi (poke / crowd controls), bukan otomatis — konsisten dengan observasi statis karena kontrolnya tidak diklik; durasi §8A tetap "tidak tercatat" (tidak teramati). #2 "Atlas is working •••" (teramati tanpa perubahan) — kode MENGANIMASI titik (`.typing-dot` 1300ms infinite, opacity 0,3 ↔ 1, delay 150/300ms per titik); KONTRADIKSI dengan observasi (tidak ada perubahan antar screenshot): kemungkinan titik sedang di fase datar keyframes (0–70% opacity 0,3) atau terlalu halus untuk tertangkap screenshot; status §8A tidak diubah (tetap BELUM TERAMATI). #4 scroll (scroll-reveal tidak tertangkap) — kode MEMILIKI sistem reveal (`.reveal` 450ms, geser 14px/6px, delay 0–420ms); observasi tidak menangkapnya; status §8A tetap BELUM TERAMATI. #3 load, #5 hover: tidak ada durasi CSS yang dapat dipasangkan. Tambahan (bukan §8A): wordmark footer "Ledgerly Co" huruf-per-huruf 380ms + delay 0–280ms; `home-rise` 320ms (entrance homepage, blur 5px + naik 8px).

---

## GENERATION PROMPT

Bangun replika 1:1 situs Ledgerly Co sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan homepage: hero hitam dengan grid kotak placeholder berwarna-warni sebagai pengganti kerumunan wajah hewan (tanpa gambar), headline "The team chat where people and AI agents share the room.", tombol "Create a workspace" dan "Watch the launch film" (data-dead, tanpa video), label "Unmute the crowd" dan "Open crowd controls" (data-dead), mockup chat lengkap dengan sidebar dan pesan verbatim (termasuk "Atlas is working •••" sebagai teks statis — JANGAN animasikan titiknya), section "Agents are in the room.", "Built for teams shipping with agents.", "Who Ledgerly Co is for", "See how it fits your stack.", timeline "We built Ledgerly Co because…", testimoni (tiga yang terpotong ditampilkan terpotong persis), FAQ dengan pertanyaan 01 TERBUKA berisi jawaban verbatim dan pertanyaan 02–10 TERTUTUP tanpa jawaban, dan footer hitam dengan ajakan akhir, kolom tautan, "©2026hilos" dan wordmark raksasa "Ledgerly Co". Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Situs ini jujur statis dalam observasi — tidak ada animasi gerak di build (tanpa gerakan kerumunan, tanpa animasi titik, tanpa scroll-reveal), meski kode situs punya nilai-nilai itu; nilai kode hanya tercatat di section INSPEKSI TERMINAL. Jangan tambah elemen yang tidak ada di spesifikasi, jangan karang jawaban FAQ 02–10, jangan lengkapi kalimat yang terpotong. Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
