# Spesifikasi Replika 1:1 — ArcadeNine 15

- **URL:** https://arcadenine15.example
- **JENIS SITUS:** Situs studio engineering — agentic and design engineering house (React Native / Expo)
- **Tanggal observasi:** 29 Nov 2026 ~15:16 Makkah (tugas browser 15:03–15:16, cloud Env 1; homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua dibuka, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-143-dps-onepagelove (laporan-inspeksi-batch-143-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. Ringkasan

- Situs studio satu kolom sangat terang, konten di tengah: hero panel mixer 3D abu-abu besar dengan empat dial dan badge bundar hitam; logo klien; dua kartu service; pernyataan sikap AI; kartu Memo; baris ikon app dan daftar pill teknologi; daftar kontribusi open source; daftar recent work; section About; footer.
- Nav pill mengambang ("Services", "Memo", "Expertise", "Recent Work", "About") mengikuti scroll, dan toggle bulan (tema) tetap di kanan bawah.
- §8A parent: 0/8 — r1 dial mixer diam BELUM; r2 badge tidak berputar BELUM; r3 baris ikon app BELUM; r4 hover mixer tanpa perubahan BELUM; r5 hover outline "Let's talk" BELUM; r6 hover kartu tanpa perubahan BELUM; r7 hover panah baris BELUM; r8 nav mengambang + toggle bulan sticky BELUM.

## 2. Struktur

- Satu halaman (homepage: https://arcadenine15.example).
- Halaman kedua: Blog — https://arcadenine15.example — EKSTERNAL (subdomain) → hanya didokumentasikan di §9, TIDAK dibangun sebagai view.
- Urutan homepage dari atas ke bawah: header (logo mark hitam kecil, "< Blog/ >", "Let's talk") → hero panel mixer + badge bundar + "Savoir-faire, at Machine Speed." + "Montréal agentic and design engineering house." + "We partner with the world's leading brands to build and maintain their flagship apps." + "Book a discovery call" + "hello@arcadenine15.example" → logo klien "Expo", "Dialoga", "LOOP", "FINO" → "SERVICES" / "Greenfield, brownfield, we do it all." → kartu "Product" dan "Consulting" → "OUR STANCE ON AI" → nav pill mengambang → "Memo" → "EXPERTISE" / "Build like the best" + baris ikon app + pill teknologi → "OPEN SOURCE" → "Recent Work" / "10 YEARS, 35+ APPS" → "About" → footer.

## 3. Warna & Tipografi

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Warna: latar abu-abu hampir putih, teks hitam, aksen biru untuk link dan pill nav terpilih, dial kuning-limau dan jarum/tombol merah pada mixer.
- Tipografi: huruf tebal, membulat, rapat untuk heading; huruf kecil abu-abu polos untuk body dan label kapital kecil.
- Tidak ada nama font atau kode hex yang dipublikasikan di section ini.

## 4. Atas halaman (header)

- Header: logo mark hitam kecil, "< Blog/ >", "Let's talk" (pill).
- "Let's talk" menampilkan outline hover di final reload tanpa hover — di replika pill dibangun normal + §11.
- Toggle bulan (tema) tetap di kanan bawah halaman.

## 5. Hero

- Panel mixer abu-abu dengan empat dial berlabel "Product", "Consulting", "React Native" dan "EXPO", marking "MIN" / "MAX" dan tombol merah di bawahnya; badge bundar hitam dengan mark atom.
- "Savoir-faire, at Machine Speed."
- "Montréal agentic and design engineering house."
- "We partner with the world's leading brands to build and maintain their flagship apps."
- "Book a discovery call"
- "hello@arcadenine15.example"
- Dial mixer DIAM (cek 5 detik, sudut identik antar load) dan badge tidak berputar → di replika keduanya dibangun statis (gambar) + §11.

## 6. Section demi section

### 6.1 Logo klien

- "Expo", "Dialoga", "LOOP", "FINO"

### 6.2 SERVICES

- "SERVICES"
- "Greenfield, brownfield, we do it all."
- "Whether you are building a new application or need support on an existing one, we are here to help."
- "Product" — "Build the best app, from scratch" / "WHAT IT IS" / "Design engineering oriented." / "The perfect foundation for a company going mobile." / "Battle tested workflow powering apps for the world's best companies." / "WHY US" / "Our apps are used by millions of people across the globe." / "We are recommended by Expo."
- "Consulting" — "Extend your team, upgrade your app" / "WHAT IT IS" / "Enterprise-oriented workflow." / "SDK building and maintenance." / "Expo, React Native upgrades." / "Custom native modules." / "Brownfield work." / "WHY US" / "React Native Core Contributors." / "10 years of React Native specialization."

### 6.3 OUR STANCE ON AI

- "OUR STANCE ON AI"
- "We use Agentic AI technology to help us write better code, faster. It is the perfect co-pilot, pairing with our taste and expertise. While it helps us produce the code, we take full ownership of whatever we ship. We have not outsourced our work to machines, nor our judgment. Careful review and skillful training of both teammates and agents is, for us, an integral part of the path forward in the AI era."

### 6.4 Nav pill mengambang

- Pill mengambang bertuliskan "Services", "Memo", "Expertise", "Recent Work", "About", dengan section aktif disorot biru.

### 6.5 Memo

- "Memo"
- "YEAR 2025"
- "Small Screen,"
- "Big Moments."
- "Our tenth year was a big one! New RN architecture, Edge to Edge mandatory on Android, Liquid Glass," [terpotong di tepi kartu]

### 6.6 EXPERTISE

- "EXPERTISE"
- "Build like the best"
- Baris ikon app termasuk "NGL", "Burger Crown", "Chorus", "Pizza Hearth", "TicketNest", "Gadget Depot"
- "The world's top brands — including the National Gridiron League, Pizza Hearth and Macrosoft — use React Native" [terpotong]
- "FULL-STACK && CUSTOM"
- Pill teknologi: "React Native", "Expo", "Native Modules", "Brownfield Integrations", "TypeScript", "Objective-C", "Swift", "Java", "Kotlin", "EAS", "AWS", "In-App Purchases", "Apple Wallet", "Google Wallet", "AR", "Web3", "Subscriptions", "Custom SDK's", "Local First"
- "Need something special?"
- "We're always up for something new."

### 6.7 OPEN SOURCE

- "OPEN SOURCE"
- "The tech we use is great because it is open source."
- "We give back as much as we can by open sourcing our tools."
- Baris kontribusi: "chore: release 5.1.0", "fix(flick): fix flick with useLayoutEffect", "fix(web): add proxy url for web support", "added iOS camera specs", "Update README.md"
- "VIEW OUR CONTRIBUTIONS"
- "Github"

### 6.8 Recent Work

- "Recent Work"
- "10 YEARS, 35+ APPS"
- "Expo — Recommending us since 2016", "Dialoga — Acquired by Brightwater Mutual", "Fino — Backed by Redwood Partners", "LOOP — Coffee meets Culture", "Tallow Messenger — Built on Orbitnet", "Prism — The most fun crypto wallet", "Gatherly — 30m attendees brought together"

### 6.9 About

- "About"
- "HQ -> MTL, CANADA"
- "UTC - 4"
- "It all started with a blog in the early days of iOS development. We started publishing regular how-to articles about development on Apple devices. A few new clients later, ArcadeNine 15 was officially founded in 2015 in Montreal. Later that year, A large tech company open-sourced React Native, and we went all-in, evolving into the React Native engineering studio we are today."

### 6.10 Footer

- "General" / "hello@arcadenine15.example"
- "New Business" / "hello@arcadenine15.example"
- "EN" / "FR", plus ikon sosial dan toggle bulan (tema) tetap di kanan bawah.

## 7. Teks Verbatim

- "< Blog/ >", "Let's talk"
- "Product", "Consulting", "React Native", "EXPO", "MIN", "MAX"
- "Savoir-faire, at Machine Speed."
- "Montréal agentic and design engineering house."
- "We partner with the world's leading brands to build and maintain their flagship apps."
- "Book a discovery call", "hello@arcadenine15.example"
- "Expo", "Dialoga", "LOOP", "FINO"
- "SERVICES", "Greenfield, brownfield, we do it all.", "Whether you are building a new application or need support on an existing one, we are here to help."
- "Product" — "Build the best app, from scratch" / "WHAT IT IS" / "Design engineering oriented." / "The perfect foundation for a company going mobile." / "Battle tested workflow powering apps for the world's best companies." / "WHY US" / "Our apps are used by millions of people across the globe." / "We are recommended by Expo."
- "Consulting" — "Extend your team, upgrade your app" / "WHAT IT IS" / "Enterprise-oriented workflow." / "SDK building and maintenance." / "Expo, React Native upgrades." / "Custom native modules." / "Brownfield work." / "WHY US" / "React Native Core Contributors." / "10 years of React Native specialization."
- "OUR STANCE ON AI" / "We use Agentic AI technology to help us write better code, faster. It is the perfect co-pilot, pairing with our taste and expertise. While it helps us produce the code, we take full ownership of whatever we ship. We have not outsourced our work to machines, nor our judgment. Careful review and skillful training of both teammates and agents is, for us, an integral part of the path forward in the AI era."
- "Services", "Memo", "Expertise", "Recent Work", "About"
- "Memo", "YEAR 2025", "Small Screen,", "Big Moments.", "Our tenth year was a big one! New RN architecture, Edge to Edge mandatory on Android, Liquid Glass," [terpotong di tepi kartu]
- "EXPERTISE", "Build like the best", "NGL", "Burger Crown", "Chorus", "Pizza Hearth", "TicketNest", "Gadget Depot", "The world's top brands — including the National Gridiron League, Pizza Hearth and Macrosoft — use React Native" [terpotong], "FULL-STACK && CUSTOM", "React Native", "Expo", "Native Modules", "Brownfield Integrations", "TypeScript", "Objective-C", "Swift", "Java", "Kotlin", "EAS", "AWS", "In-App Purchases", "Apple Wallet", "Google Wallet", "AR", "Web3", "Subscriptions", "Custom SDK's", "Local First", "Need something special?", "We're always up for something new."
- "OPEN SOURCE", "The tech we use is great because it is open source.", "We give back as much as we can by open sourcing our tools.", "chore: release 5.1.0", "fix(flick): fix flick with useLayoutEffect", "fix(web): add proxy url for web support", "added iOS camera specs", "Update README.md", "VIEW OUR CONTRIBUTIONS", "Github"
- "Recent Work", "10 YEARS, 35+ APPS", "Expo — Recommending us since 2016", "Dialoga — Acquired by Brightwater Mutual", "Fino — Backed by Redwood Partners", "LOOP — Coffee meets Culture", "Tallow Messenger — Built on Orbitnet", "Prism — The most fun crypto wallet", "Gatherly — 30m attendees brought together"
- "About", "HQ -> MTL, CANADA", "UTC - 4", "It all started with a blog in the early days of iOS development. We started publishing regular how-to articles about development on Apple devices. A few new clients later, ArcadeNine 15 was officially founded in 2015 in Montreal. Later that year, A large tech company open-sourced React Native, and we went all-in, evolving into the React Native engineering studio we are today."
- "General", "hello@arcadenine15.example", "New Business", "hello@arcadenine15.example", "EN", "FR"
- Halaman kedua (§9): "React Native engineering deep dives", "21.10.26 Building the Offline-First App Behind 3 Million Check-Ins at Fortune 500 Events", "Pierre-Élie Corbin", "10.09.26 Introducing Stagehand: React Native environments for coding agents", "Jonas Dufresne", "11.08.26 iOS Asset Catalogs Are Coming to React Native", "Need a React Native Partner?", "About us ↗"

## 8. Animasi & Interaksi

- Dial mixer diam dalam cek 5 detik diam dan sudut identik antar load (§8A r1 BELUM). Terminal memastikan mixer adalah gambar statis.
- Badge bundar tidak berputar dalam 5 detik (§8A r2 BELUM). Terminal memastikan badge adalah gambar statis.
- Baris ikon app: ikon berbeda terlihat di posisi scroll berbeda (§8A r3 BELUM — scroll-driven; gerak otomatis tidak terverifikasi di satu posisi tetap karena screenshot cek diam tak bergambar).
- Hover panel mixer: tanpa tilt dan tanpa gerak dial (§8A r4 BELUM).
- Hover "Let's talk": outline biru muncul mengelilingi pill (§8A r5 BELUM — outline/colour swap tanpa gerak).
- Hover kartu "Product": tanpa perubahan terlihat (§8A r6 BELUM).
- Hover baris work: panah biru muncul di kiri baris yang di-hover (§8A r7 BELUM — muncul instan, tanpa slide/fade teramati).
- Nav pill mengambang dengan pill terpilih berubah per section, dan toggle bulan tetap (§8A r8 BELUM — sticky/fixed dan instant swap).
- Tidak ada loader/preloader, video, jam, atau mouse-follow yang teramati.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Auto | Dial mixer | Tanpa gerak dalam cek 5 detik diam; sudut dial identik antar load | BELUM | tidak tercatat | Terminal-only: mixer adalah gambar statis; tidak ada keyframes/transition/rotate untuk dial di CSS maupun JS — dikonfirmasi statis, status BELUM tetap |
| 2 | Auto | Badge bundar | Tanpa rotasi dalam 5 detik | BELUM | tidak tercatat | Terminal-only: badge adalah gambar statis; tidak ada animasi rotasi — dikonfirmasi statis, status BELUM tetap |
| 3 | Scroll/auto | Baris ikon app | Ikon berbeda terlihat di posisi scroll berbeda | BELUM | tidak tercatat | Scroll-driven; gerak otomatis tidak terverifikasi di satu posisi tetap — screenshot cek diam tak bergambar. Terminal-only: marquee ikon app otomatis 30 detik/loop, linear, infinite (translateX 0 → -1694px) — kode membuktikan marquee otomatis tapi observasi tidak bisa memverifikasi; bukan fill, status BELUM tetap |
| 4 | Hover | Panel mixer | Tanpa tilt atau perubahan dial | BELUM | tidak tercatat | Terminal-only: mixer statis; tidak ada aturan hover pada elemen mixer — status BELUM tetap |
| 5 | Hover | "Let's talk" | Outline biru muncul mengelilingi pill | BELUM | tidak tercatat | Outline/colour swap tanpa gerak. Terminal-only: aturan hover/outline spesifik pill tidak ditemukan di chunk yang dibedah; hanya transisi generik 0,2–0,4 detik — durasi spesifik tidak terpetakan, status BELUM tetap |
| 6 | Hover | Kartu "Product" | Tanpa perubahan terlihat | BELUM | tidak tercatat | Terminal-only: kartu offering tilt JS (perspective 1000px, rotateY ±5deg, rotateX ∓5deg), transition none saat hover — tilt mengikuti kursor tanpa durasi; observasi tidak melihat perubahan, status BELUM tetap |
| 7 | Hover | Baris work | Panah biru muncul di samping baris yang di-hover | BELUM | tidak tercatat | Muncul instan, tanpa slide/fade teramati. Terminal-only: tidak ada aturan slide/fade khusus untuk panah baris yang ditemukan; transisi generik opacity 0,2 detik ada di situs — status BELUM tetap |
| 8 | Scroll | Nav pill mengambang + toggle bulan | Pill terpilih berubah per section; toggle bulan tetap | BELUM | tidak tercatat | Sticky/fixed dan instant swap. Terminal-only: toggle bulan hover scale 1.1 (transform 0.3s ease), pergantian ikon opacity/filter 0.35s ease — itu milik tombol tema, bukan perpindahan pill nav; status BELUM tetap |

Terdokumentasi: 0 gerakan Terverifikasi. Belum teramati: 8 gerakan/elemen.

## 9. Halaman Kedua

- Halaman: Blog — https://arcadenine15.example ("Blog: React Native Engineering by ArcadeNine 15") — EKSTERNAL (subdomain arcadenine15.example) → didokumentasikan saja, TIDAK dibangun sebagai view.
- Tampilan tertangkap: "React Native engineering deep dives", "21.10.26 Building the Offline-First App Behind 3 Million Check-Ins at Fortune 500 Events" / "Pierre-Élie Corbin", "10.09.26 Introducing Stagehand: React Native environments for coding agents" / "Jonas Dufresne", "11.08.26 iOS Asset Catalogs Are Coming to React Native" / "Jonas Dufresne", "Need a React Native Partner?", "About us ↗", ikon sosial dan toggle bulan. Scroll halaman blog tidak berpengaruh — hanya tiga post yang muat di halaman.

## 10. Responsif

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. Perbedaan & Catatan

- Dial mixer DIPASTIKAN statis (gambar) — diam dalam cek 5 detik, sudut identik antar load, nol aturan rotasi di terminal → di replika dial dibangun statis.
- Badge DIPASTIKAN statis (gambar) — tidak berputar, gambar statis di terminal → di replika badge dibangun statis.
- Baris ikon app: di replika dibangun statis apa adanya (ikon "NGL", "Burger Crown", "Chorus", "Pizza Hearth", "TicketNest", "Gadget Depot" dalam satu baris). Kode menunjukkan marquee otomatis 30 detik/loop yang tidak terverifikasi observasi (screenshot cek diam tak bergambar) — nilai itu hanya ada di section INSPEKSI TERMINAL, §8A r3 tetap BELUM.
- Kata "Copied!" HANYA ada di page data, tidak pernah terlihat di screenshot → TIDAK PERNAH dikutip/dibangun di replika mana pun.
- "Let's talk" menampilkan outline hover di final reload tanpa hover → di replika pill dibangun normal (tanpa outline), karena outline itu state hover, bukan state default.
- Alat browser melaporkan gambar tidak tersedia di beberapa view (6 di satu view, 15 di view lain, 2 di load akhir, termasuk mixer dan badge) sementara screenshot tetap menunjukkan gambar-gambar itu ter-render; laporan itu dicatat sebagai observasi level alat, bukan sebagai gambar rusak secara visual.
- Ikon "X" di bar sosial blog sangat redup di screenshot blog pertama dan lebih jelas di screenshot kedua.
- Warna di build memakai nama warna CSS (whitesmoke, white, black, grey, blue, yellow, red) sebagai aproksimasi dari observasi visual (latar abu hampir putih, teks hitam, aksen biru, dial kuning-limau, jarum/tombol merah).
- Stand-in di replika: tidak ada stand-in waktu — tidak ada angka durasi yang dipakai di build; panel mixer dan badge dibangun sebagai gambar/placeholder statis berlabel.
- Halaman kedua Blog (EKSTERNAL, subdomain) tidak dibangun sebagai view; link "< Blog/ >" menaut ke situs eksternal tersebut.
- Tidak ada banner cookie / modal; tidak ada yang diklik untuk cookie.

## 12. Cookie & Data

- Cookie: tidak ada modal cookie dan tidak ada strip cookie yang muncul di load, scroll, atau hover mana pun; tidak ada teks strip untuk dikutip. Tidak ada link privasi atau cookie yang terlihat di screenshot homepage.
- Data: kata "Copied!" muncul di page data di samping alamat email tetapi tidak pernah terlihat di screenshot, sehingga tidak dikutip sebagai teks terlihat. Semua teks lain di atas terbaca di screenshot.
- Cek silang curl parent (29 Nov ~15:18 Makkah): homepage HTTP 200, 127.308 byte ("ArcadeNine 15" 2×).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://arcadenine15.example — dicek terminal 29 Nov 2026 ~15:25 Makkah, homepage HTTP 200, 127.308 B, 0,47 detik (cek silang parent: 200, 127.308 B, "ArcadeNine 15" 2×).
- Stack: Next.js (Emotion CSS-in-JS, style inline di HTML).
- File yang dibedah: `/_next/static/css/89f499bf363d39f1.css` (200, 5.344 B); inline `<style>` di homepage (Emotion, ~210 blok) — sumber utama animasi; `/_next/static/chunks/pages/index-5b3ab449c379d6ce.js` (200, 64.215 B, dicek untuk dial/badge/mixer); `/_next/static/chunks/744-e2748be187fa9c32.js` (200, 238.183 B).
- **Baris ikon app (marquee):** `@keyframes animation-buze4t { 0% { transform: translateX(0) } 100% { transform: translateX(-1694px) } }`, dipakai `.css-1cd8y4s { animation: animation-buze4t 30s linear infinite }` (wadah absolut berisi ikon `/rnApps/app*.svg` 105×105) → **30 detik per loop**, linear, infinite. Catatan: frame 0% tertulis `translateX 0)` (kurung hilang, cacat penulisan) — frame 100% valid.
- **Border putus-putus link "< Blog/ >" (header):** `@keyframes animation-ji5k0u { from { stroke-dashoffset: 0 } to { stroke-dashoffset: -100 } }`, `.css-1lb6hvg rect { animation: animation-ji5k0u 10s linear infinite }` → **10 detik per loop** (marching-ants, stroke warna brand). Hover: svg opacity 0,5→1, `transition: opacity 0.3s ease`.
- **Blob blur dekoratif:** `@keyframes moveBlur` (translate ±10% empat arah), `.css-szki2t { animation: moveBlur 2s ease-in-out infinite alternate }` (120×120, blur 16px, warna `--color-brand-primary-blur-filter: #e438ffb5`) → **2 detik** per arah.
- **Pulse kotak kecil:** `@keyframes pulse { 0%,100% { box-shadow: inset 0 0 0 0 ... } 50% { box-shadow: inset 0 0 6px 6px ... } }`, `animation: pulse 6s ease-in infinite` (elemen 24×24, radius 6px) → **6 detik**.
- **Hover wobble tombol:** `@keyframes animation-1o3ljnx` (scale 1 → 1.05,0.95 → 0.95,1.05 → 1) dan `animation-lxkbg` (scale 1 → 1.02,0.98 → 0.99,1.01 → 1), keduanya `0.3s ease-out` pada `:hover` — dipakai tombol "Book a discovery call" (`.css-1xafxa7`), link "VIEW OUR CONTRIBUTIONS"/Github (`.css-1u6o8vx`, opacity 0,65 + wobble; `transition: opacity 0.15s`), dan elemen shader `.css-d3uz57`.
- **Dialog:** `@keyframes fadeIn/fadeOut`, `.2s ease-in-out`.
- **Tema:** `[data-theme] * { transition: background-color .25s ease, color .25s ease, border-color .25s ease, fill .25s ease, stroke .25s ease }` → 0,25 detik.
- **Moon toggle (fixed kanan-bawah):** `transition: transform 0.3s ease`, hover `scale(1.1)`; slot ikon `transition: opacity 0.35s ease, filter 0.35s ease` (blur 6px ↔ 0).
- **Kartu offering (Product/Consulting):** `.offeringCard:hover { transition: none; transform: perspective(1000px) rotateY(calc(var(--tiltX) * 5deg)) rotateX(calc(var(--tiltY) * -5deg)) }` — tilt JS-driven (maks ±5°), tanpa durasi transisi (langsung mengikuti kursor).
- **Transisi umum lain di inline style:** opacity 0,2 detik (×10), opacity/filter 0,25 detik (×8), opacity 0,4 detik (×4), color 0,3 detik, box-shadow/border 0,4 detik, box-shadow 0,25 detik + transform 0,25 detik.
- **Dial mixer & badge:** TIDAK ADA animasi/rotasi di mana pun — 0 kemunculan `rotate` di HTML; mixer adalah gambar statis `/heroPlaceholders/heroPlaceholderLight.webp` (alt "3D model placeholder"); badge adalah gambar statis `/rnBadge.png` (114×114, alt "ArcadeNine 15 Logo"). "dial" yang muncul di HTML hanyalah kata "Dialoga".
- **"Let's talk":** teks pill dirender via JS (tidak ada di HTML SSR); tidak ditemukan aturan hover/outline khusus untuk pill itu di chunk yang dibedah — hanya transisi generik situs (0,2–0,4 detik). Durasi spesifik tidak terpetakan.
- Font: Inter (variable 100–900, `@font-face` woff2), fallback Arial (`Inter Fallback`, ascent-override 90,44%). Satu font lain disebut: `Maru` (label kecil 12px, mis. "< Blog/ >").
- Warna (token `:root`): `--color-bg-primary: #f0f0f0`, `--color-bg-secondary: #ffffff`, `--color-text-primary: #121212`, `--color-text-secondary: #828282`, `--color-border: #1212120f`, `--color-brand-primary: #3891ffff` (dark: `#7bb6ff`), `--color-brand-primary-transparent: #3892ff22`, `--color-brand-primary-blur-filter: #e438ffb5`. Dark: bg `#121212`, secondary `#1e2121`, teks `#ffffff`.
- Breakpoint: `@media (max-width: 630px)`, `@media (max-width: 700px)` (di JS); tanpa breakpoint desktop besar di CSS utama.
- Radius: dialog/kartu 6px (elemen pulse), 16,5px (rx rect border), 18px (pill "< Blog/ >"), 50% (tombol bulan).
- Ukuran teks: base 16px; label Maru 12px; H3 `letter-spacing: -2%`; `word-spacing: -2%` pada body.
- Pemetaan ke §8A (parent 0/8):
  - r1 — dial mixer diam (cek 5 detik) — terminal-only — mixer = gambar statis; tidak ada keyframes/transition/rotate untuk dial di CSS maupun JS → **tetap BELUM (dikonfirmasi statis)**.
  - r2 — badge tidak berputar — terminal-only — badge = `/rnBadge.png` statis; tidak ada animasi rotasi → **tetap BELUM (dikonfirmasi statis)**.
  - r3 — baris ikon app (beda ikon di posisi scroll berbeda) — TERPETAKAN — `animation-buze4t 30s linear infinite`, translateX 0 → -1694px, wadah ikon app 105×105 → **30 detik/loop (bukan scroll-driven: marquee otomatis; parent mencatat BELUM karena cek diam gagal akibat screenshot tanpa gambar — terminal membuktikan animasinya ada)**. **Status §8A tetap BELUM (keputusan parent) — nilai ini terminal-only, bukan fill.**
  - r4 — hover mixer tanpa perubahan — terminal-only — mixer statis; tidak ada aturan hover pada elemen mixer → **tetap BELUM**.
  - r5 — hover outline "Let's talk" — terminal-only — aturan hover/outline spesifik pill tidak ditemukan di chunk yang dibedah; hanya transisi generik 0,2–0,4 detik → **tetap BELUM (durasi spesifik tidak terpetakan)**.
  - r6 — hover kartu tanpa perubahan — terminal-only — kartu offering: tilt JS `perspective(1000px) rotateY(±5deg) rotateX(∓5deg)`, `transition: none` saat hover — tilt mengikuti kursor tanpa durasi; observasi tidak melihat perubahan → **tetap BELUM (mekanisme tilt ada, tanpa durasi; observasi tidak melihat perubahan)**.
  - r7 — hover panah baris (instant) — terminal-only — tidak ada aturan slide/fade khusus untuk panah baris yang ditemukan; transisi generik opacity 0,2 detik ada di situs → **tetap BELUM**.
  - r8 — nav mengambang + toggle bulan sticky — terminal-only — toggle bulan: hover scale(1.1) `transform 0.3s ease`; pergantian ikon `opacity/filter 0.35s ease`; nav pill: opacity 0,4→1 saat hover tanpa transition khusus yang tercatat → **tetap BELUM (durasi toggle terukur 0,3/0,35 detik, tapi itu milik tombol tema, bukan perpindahan pill nav)**.
- Catatan tambahan (terminal-only, di luar §8A): border putus-putus "< Blog/ >" 10 detik/loop; blob blur 2 detik; pulse 6 detik; wobble hover tombol 0,3 detik; transisi tema 0,25 detik; dialog fade 0,2 detik.
