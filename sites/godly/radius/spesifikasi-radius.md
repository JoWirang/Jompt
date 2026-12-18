# SPESIFIKASI REPLIKA — RADIUS

- URL: https://threadlinegroup.example
- JENIS SITUS: Landing page browser (Radius — browser sebagai IDE, coding agents paralel)
- Tanggal observasi: 27 Nov 2026 (14:19–14:20 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Radius
- URL: https://threadlinegroup.example (tidak ada redirect)
- Judul tab homepage: "Radius — Your browser is your IDE | Radius"
- Bahasa: Inggris.
- Jenis: landing page produk — browser untuk menjalankan coding agents paralel di samping PR, docs, terminal, dan localhost.

## §2. PETA SITUS

- /pricing → 404 (halaman error putih polos); judul tab "Radius - Make your browser yours"; H1 "404" (satu-satunya H1 adalah kode error; tidak ada H1 pricing).
- /about → 404 (identik dengan /pricing); judul tab "Radius - Make your browser yours"; H1 "404".
- /blog → 404 (identik); judul tab "Radius - Make your browser yours"; H1 "404".
- /contact → 404 (identik); judul tab "Radius - Make your browser yours"; H1 "404".
- /careers → 404 (identik); judul tab "Radius - Make your browser yours"; H1 "404".

## §3. PALET WARNA

- Tema GELAP di seluruh homepage; latar hitam/gelap; header gelap; tombol pill "Download" terang.
- Halaman 404: putih polos.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; H1 hero besar "Your browser should be your IDE."

## §5. LAYOUT UMUM

- Header: logo/wordmark Radius di kiri; di kanan "Docs", "Changelog", "Community", dan tombol pill "Download". Tema gelap. Header TIDAK sticky — header bergeser menjauh saat scroll dan tidak terlihat di screenshot tengah halaman.
- Hero: H1 (persis): "Your browser should be your IDE." Copy hero: "Radius is a browser where you can run coding agents in parallel, right next to your PRs, docs, terminals, and localhost." Tombol: "Download for macOS". Di bawah hero: jendela browser Radius berilustrasi besar yang menampilkan pinned tab dan proyek dengan worktree, dengan item sidebar "Linear", "Figma", "X", "GitHub", "pied-piper", "middle-out", "new-internet", dan teks terminal "PASS src/compression/MiddleOutEncoder.test.ts (12 tests)". Lalu: "Use Claude Code, Codex or Cursor Agent directly inside Radius. No new subscription." Label/logo: "Claude", "OpenAI Codex", "Cursor".
- TIDAK ada announcement bar. TIDAK ada loader, cookie dialog, atau pop-up.
- Footer: area besar hitam dengan outline elips konsentris samar dan gambar berlabel "Radius mark". Bar bawah footer (kiri ke kanan): "hello@threadlinegroup.example", "Privacy Policy", "Terms of Service", kontrol tema "Light theme" dan "Dark theme" (Dark theme terlihat ditekan), dan "Sandbox Technologies INC."

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Hero (H1, copy, tombol, mock-up browser, label agent)
2. "Code directly in the browser, with your agents." (3 kartu H3)
3. "Privacy that keeps you in control." (3 kartu H3)
4. "Good to know." (4 FAQ)
5. Final CTA "Make the browser your IDE." (2 tombol download)
6. Footer (area hitam + bar bawah)

Kelima sub-path → halaman 404 putih polos yang sama (H1 "404", H2 "This page could not be found.", tanpa header/footer).

## §7. PER SECTION

### Hero
- Seperti §5. H1 membungkus beberapa baris; di screenshot pertama hanya "Your browser should be" yang jelas di viewport atas, sisanya di bawah — H1 lengkap sesuai struktur halaman.

### Code directly in the browser, with your agents.
- H2: "Code directly in the browser, with your agents."
- H3: "Everything is a tab." — "Your agent runs in a tab. So does the terminal, the diff viewer, and every PR, doc, dashboard, and localhost preview."
- H3: "Spaces for projects. Groups for worktrees." — "Radius automatically creates new spaces for your different projects, and organizes your worktrees into groups, so you can see everything at a glance."
- H3: "Script your setup." — "Radius tabs and groups are completely scriptable through Unix commands. Open tabs, arrange splits, and set up a worktree with a single command." Tautan di copy: "Radius CLI" dan "create setup commands for worktrees". Terminal berilustrasi di section ini menampilkan "Last login: Fri Aug 14 17:25:09 on ttys007" dan "richard — -zsh — 80×24".
- Anotasi: heading section ini tampak terdistorsi/piksel saat scroll masuk (baris bertumpuk di satu screenshot) — dibangun normal + anotasi.

### Privacy that keeps you in control.
- H2: "Privacy that keeps you in control."
- H3: "Local-first" — "Worktrees, sessions, and agent state live on your machine. Opt out of analytics at anytime."
- H3: "Your credentials" — "Agents authenticate with their providers directly. All your keys are stored locally."
- H3: "Your terms" — "Opt out of product analytics at any time. Your privacy preferences are always yours to set."

### Good to know.
- H2: "Good to know." — empat pertanyaan FAQ dengan jawaban di page text:
  - "What does Radius cost?" — "Radius is free. Connect the Claude, Codex, or Cursor account you already use. Radius adds no additional cost."
  - "Which agents does it work with?" — "Claude Code, Codex, and Cursor, using the subscription you already have. Agents authenticate with their providers directly."
  - "What platforms are supported?" — "Just macOS for now. Download for" — "Apple Silicon" — "or" — "Intel" — "."
  - "Is Radius Chromium-based?" — "Yes. Radius is built on Chromium, so sites and web apps behave like they do in a modern Chromium browser."

### Final CTA
- H2: "Make the browser your IDE." — "Download Radius, connect the agent you already use, and start running work in parallel. Free, on macOS." — "Download for macOS" dan "Download for Intel Mac".
- Anotasi: heading ini tampak piksel/terdistorsi hurufnya di satu screenshot saat scroll masuk.

### Footer homepage
- Seperti §5.

### /pricing, /about, /blog, /contact, /careers — SATU 404 putih polos identik
- Judul tab: "Radius - Make your browser yours".
- H1: "404" (satu-satunya H1 adalah kode error). H2: "This page could not be found."
- Halaman putih polos. TIDAK ada header, footer, tabel pricing, atau konten lain.
- /contact: satu-satunya detail kontak yang terlihat di mana pun adalah email footer homepage "hello@threadlinegroup.example".

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header TIDAK sticky (scroll menjauh) | Scroll | Header tidak terlihat di screenshot tengah halaman — header bergeser menjauh saat scroll | header class sticky top-0 z-50 di HTML mentah; transisi warna 150ms (default transition .15s); observasi mencatat header menjauh saat scroll — kemungkinan hide-on-scroll JS | Terverifikasi |
| 2 | Heading distorted/pixelated saat scroll masuk | Scroll | Heading section tampil dengan rendering terdistorsi/piksel saat scroll masuk — terlihat pada "Code directly in the browser, with your agents." (baris bertumpuk/terdistorsi) dan "Make the browser your IDE." (huruf piksel/terdistorsi) | reveal H1 memakai clip-path inline (inset 100% → 0) digerakkan JS; tidak ada durasi animasi clip-path di CSS | Terverifikasi |
| 3 | Mock-up browser berubah konten antar section | Scroll | Mock-up browser berilustrasi berubah konten antar section (tab, panel chat/diff/terminal, dan tampilan worktree berbeda) | hero-window-rise 0,42 detik cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 4 | Gambar pending saat first load, lalu decoded | Load | Image check melaporkan 11 decoded dan 26 pending saat first load; di tampilan berikutnya 37 decoded dan 0 pending | tidak ada aturan loading gambar di CSS; 26 gambar pending saat first load lalu decoded (pemuatan browser) | Terverifikasi |
| 5 | FAQ "Good to know." expand/collapse | Klik | Empat pertanyaan FAQ dengan jawaban di page text; tidak diklik — perilaku expand/collapse tidak terverifikasi | tidak ada aturan FAQ/accordion di CSS (0 'faq'/'accordion' di CSS) | BELUM terverifikasi |
| 6 | Tombol Download / Download for macOS / Intel Mac | Klik | Tombol download tidak diklik — tujuan dan perilakunya tidak terverifikasi | transition-colors 150ms (default transition .15s) | BELUM terverifikasi |
| 7 | Theme toggle Light theme / Dark theme | Klik | Kontrol tema tidak diklik — perilakunya tidak terverifikasi | transition-colors 150ms (default transition .15s) | BELUM terverifikasi |
| 8 | Dropdown / tautan Docs, Changelog, Community | Klik | Tautan header tidak diklik — tujuannya tidak terverifikasi | transition-colors 150ms (default transition .15s) | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat; screenshot pertama sudah menampilkan hero termuat | 0 elemen loader di HTML mentah (kata 'loader' hanya di posthog-loader/analytics); keyframe browser-reload-spin 0,5 detik + spinner 0,78 detik linear infinite hanya untuk UI browser di dalam aplikasi | TIDAK ada |
| 10 | Cookie dialog / pop-up | Load | Tidak ada cookie banner, modal, atau pop-up yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 11 | Video hero | Load | Tidak ada video yang terlihat memutar di hero; hero berupa jendela browser berilustrasi | 0 <video> di HTML mentah | TIDAK ada |
| 12 | Carousel / slider bergerak | Load | Tidak ada carousel atau gerakan slide yang terlihat antar screenshot | 0 'carousel' di CSS; tidak ada slider di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Header tidak sticky; tombol download dan tautan header tidak diklik.
- FAQ "Good to know." dibangun dengan jawaban terlihat (perilaku expand/collapse tidak terverifikasi).
- TIDAK ada loader, cookie dialog, atau pop-up.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan dan tombol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing, about, blog, contact, atau careers yang berfungsi di URL yang diketik (kelimanya 404).
- Tidak ada announcement bar, loader, cookie dialog, atau pop-up.
- Tidak ada harga berdenominasi mata uang di mana pun; satu-satunya pernyataan terkait harga adalah "Radius is free."
- Tidak ada section statistik situs (tidak ada jumlah user/download); angka yang terlihat hanya di dalam mock-up UI produk (mis. "12 tests", "Worked for 21s", "Edited 3 files", "+277", "-12") — angka mock-up TIDAK dibangun sebagai statistik situs.

## §12. YANG BELUM PASTI

- Beberapa paragraf panjang homepage terpotong di pembacaan teks awal (berakhir "…"); baris kunci dibaca ulang dan dikutip penuh di atas; baris yang tidak dikutip penuh diperlakukan sebagai terpotong, bukan dilengkapi dengan tebakan.
- Gambar yang pending saat first load (26 gambar) dan 25 gambar kecil 32×32 yang pending di satu langkah scroll — konten akhirnya tidak diverifikasi satu per satu; grafik "Radius mark" di footer hanya dideskripsikan sebagai elips konsentris samar seperti terlihat.
- Semua yang ada di balik elemen yang tidak diklik: "Docs", "Changelog", "Community", "Download", "Download for macOS", "Download for Intel Mac", "Radius CLI", "create setup commands for worktrees", "Apple Silicon", "Intel", "Privacy Policy", "Terms of Service", dan tombol tema — tujuan dan perilakunya tidak terverifikasi.
- Halaman 404 tidak menampilkan kode status HTTP di tampilan browser; "404" adalah teks heading yang ditampilkan di halaman.
