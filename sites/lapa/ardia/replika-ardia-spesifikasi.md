# Spesifikasi Replika — Alder Systems 34 (#103)

- **URL:** https://aldersystems34.example
- **JENIS SITUS:** Browser open-source — company profile / landing page + multi-halaman (browser gratis untuk Mac, alternatif Arc, dibangun di atas Chromium)
- **Tanggal observasi:** Kamis 26 Nov 2026 (observasi visual live Agot; desktop; tanpa sign-in, pembelian, pengisian/pengiriman form; tombol cookie/consent tidak diklik karena tidak ada yang muncul)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 21 (`inspeksi-visual-batch21-2026-11-26.md`), bagian Alder Systems 34. Satu-satunya sumber fakta.

## 1. IDENTITAS

- **Nama situs:** Alder Systems 34
- **URL:** https://aldersystems34.example
- **Judul halaman utama:** "Alder Systems 34 · a free Arc alternative for Mac, built on Chromium"
- **Jenis situs:** Browser open-source — company profile / landing page + multi-halaman
- **Tanggal observasi:** 26 Nov 2026
- **Tema:** Browser gratis, open source, untuk Mac; sidebar ala Arc dan tampilan ala Dia di atas Chromium asli.

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama adalah homepage (https://aldersystems34.example).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Demo / Try | /try/ | Header "Demo", footer "Try demo", halaman 404 "Open the demo" |
| Benchmarks | /benchmarks/ | Header "Benchmarks", footer "Benchmarks", homepage "See the benchmarks →" |
| Arc & Dia / Moving from Arc | /arc/ | Header "Arc & Dia", footer "Moving from Arc" |
| Changelog / Release notes | /release-notes/ | Header "Changelog", footer "Changelog" |
| Privacy Policy | /privacy/ | Footer "Legal" — "Privacy" |
| Terms of Service | /terms/ | Footer "Legal" — "Terms" |
| Not found (404 situs) | /pricing/, /about/, /blog/, /contact/, /careers/, /downloads/ | URL tebakan / URL yang tidak ada (semuanya menampilkan halaman 404 situs) |

- Homepage memiliki anchor CLI: /#cli. Tidak ada halaman dokumentasi CLI terpisah yang ter-link di header/footer.
- /pricing/ = 404 situs. /about/, /blog/, /contact/, /careers/ = 404 situs. /downloads/ (URL tebakan) juga 404; link "Downloads" di footer mengarah ke https://aldersystems34.example bukan ke /downloads/.
- Tidak ada halaman di balik sign-in yang ditemukan; tidak ada tombol/link sign-in di mana pun.
- Halaman 404 situs berjudul "Not found · Alder Systems 34" dengan teks "Nothing out here." dan link "Back home" / "Open the demo".

## 3. PALET WARNA

- Latar utama: terang, seperti kertas/kanvas yang dilukis (perkiraan visual #FBF7EE).
- Rumput / bukit yang dilukis: hijau (perkiraan visual #7CB342 untuk rumput, #5A8F3C untuk bukit).
- Matahari yang dilukis: kuning-oranye (perkiraan visual #F5C542).
- Teks utama: hitam/abu-abu sangat gelap (perkiraan visual #1A1A1A).
- Teks sekunder: abu-abu gelap (perkiraan visual #5A5A5A).
- Tombol "Donate": oranye (perkiraan visual #FF6B35).
- Tombol "Download": hitam (perkiraan visual #111111) dengan teks putih.
- Garis/pemisah: abu-abu muda (perkiraan visual #E5E0D5).
- Semua hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 4. TIPOGRAFI

- Font display/judul: sans-serif grotesque, bold, ukuran besar; H1 "Touch grass." rata kiri/tengah sesuai layout hero (perataan persis tidak diverifikasi terpisah — lihat §12).
- Font isi: sans-serif, regular, ukuran sedang.
- Font mono: monospace untuk command CLI, mis. `curl -fsSL https://aldersystems34.example | bash`.
- Label/eyebrow: huruf kapital semua, ukuran kecil, mis. "NOT A SCREENSHOT. GO ON, CLICK A TAB", "BRING YOUR OWN AGENT", "MEASURED BEFORE EVERY RELEASE", "FROM THE FEED", "SAME ENGINE AS CHROME", "OPEN SOURCE", "SPONSORS".
- Judul section: huruf kapital di awal kata, mis. "The app.", "CLI.", "Benchmarks.", "What people say.", "Fair questions.", "Better view.", "Painted by many hands.", "Paid for by a few more."

## 5. LAYOUT UMUM

- Layout container dengan lebar maksimum (perkiraan visual, tidak diukur) dan padding sisi; section ditumpuk vertikal dari atas ke bawah.
- Header satu baris: logo kiri, link navigasi tengah, aksi (GitHub, Discord, Donate, Download) kanan.
- Ilustrasi lapangan rumput, bukit, dan matahari yang dilukis membentang di seluruh halaman (latar halaman).
- Garis pemisah tipis antar-section (perkiraan visual).
- Radius sudut: kecil/sedang pada tombol dan kartu (perkiraan visual, tidak diukur).
- Tidak ada sidebar.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (/)
1. Header/nav
2. Hero — "Touch grass."
3. "The app." — demo browser live + "Customize it."
4. "CLI." — "BRING YOUR OWN AGENT"
5. "Benchmarks." — "MEASURED BEFORE EVERY RELEASE"
6. "What people say." — "FROM THE FEED"
7. "Fair questions." — FAQ tertutup
8. "Better view." — "SAME ENGINE AS CHROME" + widget donasi
9. "Painted by many hands." — "OPEN SOURCE"
10. "Paid for by a few more." — "SPONSORS"
11. Footer — "Just a browser." + kolom "Project" dan "Legal" + "BUILT ON" + widget donasi

### Try (/try/)
1. Header/nav
2. Hero — "Take it for a spin."
3. Demo mock browser (tab-tab yang bisa diklik)
4. "Arc's sidebar. Dia's look." + tombol download
5. Footer (sama seperti homepage)

### Benchmarks (/benchmarks/)
1. Header/nav
2. Hero — "Numbers, not vibes."
3. Section CLI ("BRING YOUR OWN AGENT")
4. Tabel Speedometer / MotionMark / JetStream
5. "Full results"
6. "Reproducible" (link "The runner", "The results", "Last run Nov 26, 2026")
7. Footer (sama seperti homepage)

### Arc & Dia (/arc/)
1. Header/nav
2. Hero — "Arc is gone. This one isn't."
3. "If it looks familiar, it's supposed to."
4. Tabel perbandingan "Arc (and Dia, now) vs Alder Systems 34"
5. "Where Arc's ideas went"
6. "The same muscle memory"
7. "But why switch?" — "Because it costs $0." + "Is Dia really that bad?"
8. Footer (sama seperti homepage)

### Release notes (/release-notes/)
1. Header/nav
2. Hero — "Fresh paint."
3. Daftar kiri: "56 RELEASES", "STABLE / NIGHTLIES TOO", entri November 2026
4. Entri terbaru "LATEST, NOV 21 — 0.2.48"
5. Footer (sama seperti homepage)

### Privacy (/privacy/)
1. Header/nav
2. "Privacy Policy · Alder Systems 34", "Last updated: Nov 17, 2026"
3. Section: "Alder Systems 34", "The website", "Donations", "Contact"
4. Footer (sama seperti homepage)

### Terms (/terms/)
1. Header/nav
2. "Terms of Service · Alder Systems 34", "Last updated: November 17, 2026"
3. Section: "The software", "The website", "Donations", "Contact"
4. Footer (sama seperti homepage)

### Not found (404 situs)
1. Header/nav
2. "Not found · Alder Systems 34" — "Nothing out here." — "Back home" / "Open the demo"
3. Footer (sama seperti homepage)

## 7. PER SECTION

### 7.1 Header / navigasi (semua halaman)

- Logo: "Alder Systems 34".
- Link: "Demo", "CLI", "Benchmarks", "Arc & Dia", "Changelog".
- GitHub "★ 3k", ikon Discord, tombol oranye "♥ Donate", tombol hitam "Download".
- Link "Demo" bergaris bawah/aktif di screenshot.
- Tidak ada tombol/link sign-in di mana pun.
- Tidak ada kolom pencarian di header.

### 7.2 Hero homepage

- H1: "Touch grass."
- Subtext: "Arc's sidebar and Dia's look on real Chromium. Free, open source, with uBlock Origin built in."
- Tombol/link: "DOWNLOAD FOR MAC", "Download for Linux x86-64", "Download for macOS Apple Silicon", "Download for macOS Intel", "DOWNLOAD FOR LINUX", "More downloads →".
- Catatan versi: "0.2.48 · UPDATES ITSELF".
- Teks kecil: "No account. No AI agent. Just a browser."
- Ilustrasi lapangan rumput, bukit, dan matahari yang dilukis membentang di seluruh halaman.

### 7.3 "The app."

- Judul: "The app."
- Eyebrow/teks: "NOT A SCREENSHOT. GO ON, CLICK A TAB".
- Demo browser live yang bisa diklik di dalam iframe (situs React ditampilkan: "React — The library for web and native user interfaces").
- Di bawahnya: "Customize it." dengan "9 theme colours · 6 backgrounds · 3 sidebar styles · 2 window styles".

### 7.4 "CLI."

- Judul: "CLI."
- Eyebrow: "BRING YOUR OWN AGENT".
- Teks: "Any agent, one shortcut."
- Command verbatim: "curl -fsSL https://aldersystems34.example | bash" dan "Alder Systems 34 'summarise this tab in three bullets'".
- Juga: "brew install ardia-browser/Alder Systems 34/Alder Systems 34" dan "npm install -g @Alder Systems 34/cli".
- Subsection: "Send it anywhere", "What you get back", "Any agent, one shortcut".
- Link: "GET THE CLI →", "Read the CLI reference →", "See the benchmarks →".
- Command CLI tidak dijalankan saat observasi.

### 7.5 "Benchmarks." (homepage)

- Judul: "Benchmarks."
- Eyebrow: "MEASURED BEFORE EVERY RELEASE".
- Teks: "Faster in the ways you'll notice."
- Tabel Speedometer 3.1: Alder Systems 34 33.1, Dia 31.5, Helium 34.1.
- Tabel MotionMark 1.3.1: Alder Systems 34 1,168.42, Dia 1,097.29, Helium 1,194.83.
- Tabel JetStream 2: Alder Systems 34 385.0, Dia 369.9, Helium 369.1.
- "9 websites, no extension installed": Google Search 4.2s, Gmail 3.6s, YouTube 3.1s, Reddit 2.3s, Wikipedia 1.7s, GitHub 2.8s, Figma 6.5s, Notion 7.3s, X 3.6s.
- "Same tabs, one day later": Alder Systems 34 0.28 GB, Dia 1.0 GB, Helium 1.9 GB.
- "9.0 / 10" untuk "9/10" dan "8.0×" / "8.2×" dalam perbandingan memori.
- Teks: "It just feels lighter" dan "You won't wait for us."
- Catatan: baris benchmark "Playing a video" dengan "82.0" adalah label benchmark, BUKAN video player.

### 7.6 "What people say."

- Judul: "What people say."
- Eyebrow: "FROM THE FEED".
- Testimoni (diringkas): pujian untuk sidebar mirip Arc dan proyek yang dibangun terbuka di publik; nama/handle "seth", "thegigabrain"; kutipan "the arc team should've been building this".
- Teks lengkap testimoni tidak semuanya tercatat verbatim — lihat §12.

### 7.7 "Fair questions." (FAQ)

- Judul: "Fair questions."
- FAQ tertutup (accordion, semua tertutup saat dimuat). Pertanyaan:
  1. "What does it cost?"
  2. "Is Alder Systems 34 a Chromium fork?"
  3. "Which Arc features are included?"
  4. "Which Arc features are not?"
  5. "Where did the name come from?"
  6. "How do I open Alder Systems 34 from the command line?"
  7. "How do I report a bug?"
  8. "What happens if this project disappears?"
- Fragment jawaban yang terlihat: "Nothing. Alder Systems 34 is free...", "Alder Systems 34 is built on Chromium, the open-source engine behind Chrome...", "It is not associated with The Browser Company...", "Yes — the command line is part of the product, not an afterthought."
- Jawaban lengkap tidak semuanya terbaca — jangan karang. Item FAQ tidak dibuka saat observasi.

### 7.8 "Better view."

- Judul: "Better view."
- Eyebrow: "SAME ENGINE AS CHROME".
- Teks: "Your favourite extensions will work."
- Tombol download seperti di hero.
- Teks: "A small thing that keeps this project alive." + widget donasi (lihat §8).

### 7.9 "Painted by many hands."

- Judul: "Painted by many hands."
- Eyebrow: "OPEN SOURCE".
- Teks: "Built in public, every commit on GitHub."
- Kontributor: "seth", "thegigabrain", "10,000+ others" (jumlah persis tidak diverifikasi terpisah).
- Tombol: "CONTRIBUTE ON GITHUB →".

### 7.10 "Paid for by a few more."

- Judul: "Paid for by a few more."
- Eyebrow: "SPONSORS".
- Teks: "Sponsors keep the servers and code-signing certificates paid for."
- Sponsor: "Greptile", "Blacksmith", sponsor bulanan "mahofseth", "Satont".
- Tombol: "Become a sponsor".

### 7.11 Footer (semua halaman)

- Teks besar: "Just a browser."
- Kolom "Project": "Source", "GitHub", "Changelog", "Benchmarks", "Try demo", "Moving from Arc", "Downloads" (href terverifikasi: https://aldersystems34.example), "Nightly", "Report a bug", "Join Discord", "Donate", "Press kit".
- Kolom "Legal": "Privacy", "Terms".
- Disclaimer (diringkas): Alder Systems 34 proyek independen, tidak berafiliasi dengan The Browser Company, Google, atau Apple; nama adalah merek dagang terdaftar milik pemiliknya.
- "BUILT ON" — "Aria — Chromium, Electron, React, uBlock Origin, Tailwind CSS, and a lot of paint." (Perhatikan: tertulis "Aria", bukan "Alder Systems 34" — salin apa adanya.)
- Tidak ada alamat jalan, nomor telepon, atau baris copyright tahun/nama yang terlihat — copyright tidak tercatat.
- Widget donasi di footer (lihat §8).

### 7.12 Widget donasi (homepage / semua halaman, footer)

- Tombol preset: "$10", "$50", "$67", "$500", "$1,000 /mo".
- Field: "Monthly amount".
- Radio: "One-time / Monthly".
- Tombol: "Give...".
- Tidak ada kode mata uang di samping jumlah ini. Hanya "$".
- Widget tidak diisi atau dikirim saat observasi. Tombol "Donate" di header membuka/menutup widget yang sama; tidak diklik.

### 7.13 Try / Demo (/try/)

- Judul halaman: "Try Alder Systems 34 live · an Arc and Dia alternative you can click".
- H1: "Take it for a spin."
- Subtext: "A live demo, right in your browser. Click a sidebar tab, poke the Settings panel, drag the splitter. There's no sound or setup."
- Demo mock browser dengan tab: "Web browser – Wikipedia", "Hacker News", "React", "xkcd: A webcomic of romance, sarcasm, math, and language", "Rust Programming Language", "Can I use... Support tables for HTML5, CSS3, etc".
- Tombol: "Get Alder Systems 34".
- Teks: "NOT A SCREENSHOT. GO ON, CLICK A TAB / TOLD YOU."
- Di bawah: "Arc's sidebar. Dia's look." + "Open Alder Systems 34, click away, then decide." + tombol download.
- Di build, demo dibuat sebagai mock browser interaktif sederhana (tab bisa diklik mengganti konten placeholder berlabel — jangan klaim sebagai iframe live asli).

### 7.14 Benchmarks (/benchmarks/)

- Judul halaman: "Mac browser benchmarks · Alder Systems 34 vs Dia vs Helium".
- H1: "Numbers, not vibes."
- Subtext: "Benchmarks between Alder Systems 34, Dia and Helium on a MacBook Pro M4 Max — same tabs, same settings, run with the latest versions."
- Berisi juga section CLI ("BRING YOUR OWN AGENT"), tabel Speedometer/MotionMark/JetStream (angka sama seperti §7.5), "Full results", "Reproducible" (link "The runner", "The results", "Last run Nov 26, 2026"), footer yang sama.

### 7.15 Arc & Dia / Moving from Arc (/arc/)

- Judul halaman: "Moving from Arc? A free Arc replacement for Mac · Alder Systems 34".
- H1: "Arc is gone. This one isn't."
- Subtext: "A free Arc replacement for Mac — same sidebar, same Little Arc, same muscle memory. Built on real Chromium, with uBlock Origin built in."
- Section: "If it looks familiar, it's supposed to."
- Tabel perbandingan "Arc (and Dia, now) vs Alder Systems 34" (mis. Arc "Discontinued" vs Alder Systems 34 "Actively developed"; "Extensions" — Arc "Extensions", Dia "No extensions", Alder Systems 34 "Every Chrome extension").
- "Where Arc's ideas went" ("Little Arc", "Peek", "Spaces", "Split views", "Pinned tabs", "Boosts").
- "The same muscle memory" (shortcut "⌘T", "⌘S", "⌘⇧C", "⌘⇧N", "⌘⌥N", "⌃⌘F").
- "But why switch?" — "Because it costs $0." + "Is Dia really that bad?" (diringkas: Dia "a great browser, and a $30/month AI subscription", Dia Pro "$20/month").

### 7.16 Changelog / Release notes (/release-notes/)

- Judul halaman: "Alder Systems 34 release notes · every update, newest first".
- H1: "Fresh paint."
- Subtext: "Every update, newest on top. 56 so far, and the app brings you here after each one."
- Terbaru: "LATEST, NOV 21 — 0.2.48 — Your iCloud Keychain passkeys are welcome here now." dan "NOVEMBER 21, 2026 — 9 NEW, 12 FIXED, 8 SMALLER, 2 KNOWN ISSUES".
- Daftar kiri: "56 RELEASES", "STABLE / NIGHTLIES TOO", entri November 2026: 0.2.48 (Nov 21), 0.2.47 (Nov 20), 0.2.46 (Nov 12), 0.2.45 (Nov 9), 0.2.44 (Nov 4).
- Entri release-notes berisi tombol "WATCH" (tidak diklik — apa yang dibukanya tidak tercatat).

### 7.17 Privacy (/privacy/)

- Judul halaman: "Privacy Policy · Alder Systems 34", "Last updated: Nov 17, 2026".
- Ringkasan: "Alder Systems 34 doesn't collect, store, or transmit any personal information... No accounts. No analytics. No telemetry."
- Section: "Alder Systems 34", "The website", "Donations" (donasi lewat GitHub Sponsors, Open Collective, Stripe), "Contact" — "hello@aldersystems34.example".

### 7.18 Terms (/terms/)

- Judul halaman: "Terms of Service · Alder Systems 34", "Last updated: November 17, 2026".
- Ringkasan: software disediakan "as is"; section "The software", "The website", "Donations", "Contact" — "hello@aldersystems34.example".

### 7.19 Pricing — TIDAK ADA

- TIDAK ada halaman pricing. /pricing/ = 404 situs berjudul "Not found · Alder Systems 34" dengan "Nothing out here." dan "Back home" / "Open the demo".
- Tidak ada link "Pricing" di header/footer.
- Produk berulang kali digambarkan gratis: "Free, open source", "What does it cost? Nothing. Alder Systems 34 is free...", "Free forever".
- Donasi terpisah, bukan plan harga.

### 7.20 Halaman 404 — /about/, /blog/, /contact/, /careers/

- /about/, /blog/, /contact/, /careers/ SEMUANYA 404 ("Not found · Alder Systems 34", "Nothing out here.", tanpa redirect; dari 404 hanya link "Back home" dan "Open the demo").
- Tidak ada form kontak di mana pun; satu-satunya alamat kontak adalah email "hello@aldersystems34.example" di Privacy Policy dan Terms.
- Tidak ada pekerjaan/gaji.

### 7.21 Harga / mata uang (semua halaman)

- Homepage / semua halaman (widget donasi, footer): tombol preset "$10", "$50", "$67", "$500", "$1,000 /mo"; field "Monthly amount"; radio "One-time / Monthly"; tombol "Give...". Tidak ada kode mata uang di samping jumlah ini.
- FAQ / hero: "Free", "Nothing. Alder Systems 34 is free..." — tanpa jumlah.
- /arc/: "Because it costs $0."; Dia "$30/month AI subscription"; "Dia Pro — the actual browser — costs $20/month".
- Privacy/Terms, Benchmarks, Try, Release notes: tidak ada jumlah uang.
- Tidak ada gaji/harga/statistik uang lain. Hanya "$", tidak ada kode mata uang lain yang tertulis.

## 8. KOMPONEN & INTERAKSI

- Demo browser live di homepage: iframe interaktif (tab/settings/splitter bisa diklik di situs asli; interaksi di dalam iframe tidak diklik saat observasi — lihat §12).
- Demo /try/: mock browser dengan tab-tab yang bisa diklik; teks "NOT A SCREENSHOT. GO ON, CLICK A TAB / TOLD YOU."
- FAQ "Fair questions.": accordion tertutup; 8 pertanyaan tertutup saat dimuat; item tidak dibuka saat observasi.
- Widget donasi: preset "$10", "$50", "$67", "$500", "$1,000 /mo"; field "Monthly amount"; radio "One-time / Monthly"; tombol "Give...". Tidak diisi/dikirim.
- Tombol "Donate" di header membuka/menutup widget donasi yang sama; tidak diklik.
- Tombol "WATCH" di entri release-notes; tidak diklik.
- Link navigasi header/footer berpindah halaman (relatif di build).
- Link "Downloads" di footer mengarah ke https://aldersystems34.example
- Tidak ada cookie banner, tombol consent, pop-up, atau modal di halaman mana pun.
- Tidak ada form kontak, newsletter, sign-in, atau pencarian.
- Tidak ada loader/preloader.
- Tidak ada elemen video, tombol play, autoplay, atau durasi.
- Efek hover/scroll-reveal, kalau ada, tidak diuji — durasi tidak tercatat.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Ilustrasi lapangan rumput, bukit, dan matahari yang dilukis membentang di seluruh halaman | Load halaman | Ilustrasi yang dilukis ditampilkan statis di seluruh halaman | 320-360ms var(--ease-out) cubic-bezier(.22,1,.36,1), delay 400-600ms (hero-paint-in) | V |
| 2 | Demo browser live di dalam iframe di homepage ("The app.") | Load halaman | Demo browser live ditampilkan di dalam iframe; situs React ditampilkan ("React — The library for web and native user interfaces") | tidak tercatat | V |
| 3 | Klik tab demo di dalam iframe mengganti konten demo | Klik tab demo | Tab demo bisa diklik di situs asli; tidak ada tab demo yang diklik saat observasi, jadi konten penggantinya tidak tercatat | tidak tercatat | B |
| 4 | Drag splitter / poke Settings panel di demo | Klik / drag di demo | Disebut di subtext /try/ ("drag the splitter", "poke the Settings panel"); tidak diuji saat observasi | tidak tercatat | B |
| 5 | FAQ "Fair questions." tertutup saat dimuat | Load halaman | 8 pertanyaan FAQ ditampilkan tertutup | tidak tercatat | V |
| 6 | Klik pertanyaan FAQ membuka jawaban | Klik pertanyaan FAQ | Item FAQ tidak dibuka saat observasi; jawaban lengkap tidak tercatat | tidak tercatat | B |
| 7 | Widget donasi inline di footer ditampilkan | Load halaman | Widget donasi ditampilkan dengan preset "$10", "$50", "$67", "$500", "$1,000 /mo", field "Monthly amount", radio "One-time / Monthly", tombol "Give..." | tidak tercatat | V |
| 8 | Klik preset donasi / radio One-time / Monthly / isi field "Monthly amount" | Klik / isi widget donasi | Widget tidak diisi atau dikirim saat observasi; perilaku setelah klik tidak tercatat | tidak tercatat | B |
| 9 | Tombol "Donate" di header membuka/menutup widget donasi | Klik tombol "Donate" | Tombol tidak diklik saat observasi; perilaku buka/tutup tidak tercatat | tidak tercatat | B |
| 10 | Tombol "WATCH" di entri release-notes | Klik tombol "WATCH" | Tombol tidak diklik saat observasi; apa yang dibukanya tidak tercatat | tidak tercatat | B |
| 11 | Efek hover pada link, tombol, dan kartu | Hover | Tidak diuji secara sistematis saat observasi | 150-240ms var(--ease-out) cubic-bezier(.22,1,.36,1) (transition color/transform .15s-.24s) | B |
| 12 | Efek scroll-reveal saat section masuk viewport | Scroll | Tidak diuji saat observasi | scroll-linked, linear both (view-timeline dim/set) — durasi waktu tidak tercatat | B |
| 13 | Loader / preloader | Load halaman | Tidak ada layar loading, spinner, atau progress bar yang teramati | tidak tercatat | X |
| 14 | Elemen video / video player / autoplay | Load halaman / klik play | Tidak ada elemen video, tombol play, autoplay, atau durasi yang teramati di homepage, /try/, /benchmarks/, /arc/, atau /release-notes/; "Playing a video 82.0" adalah label benchmark, bukan video | tidak tercatat | X |
| 15 | Marquee | Otomatis | Tidak ada marquee yang teramati | tidak tercatat | X |
| 16 | Carousel | Otomatis / klik | Tidak ada carousel yang teramati | tidak tercatat | X |
| 17 | Counter animasi | Scroll / load halaman | Tidak ada counter animasi yang teramati | tidak tercatat | X |
| 18 | Kata berputar di headline | Otomatis | Tidak ada kata berputar yang teramati | tidak tercatat | X |
| 19 | Gerakan autoplay | Otomatis | Tidak ada gerakan autoplay yang teramati; demo live adalah iframe interaktif, bukan animasi | tidak tercatat | X |
| 20 | Cookie banner / pop-up / modal muncul saat load | Load halaman | Tidak ada cookie banner, pop-up, atau modal yang muncul di halaman mana pun yang dibuka | tidak tercatat | X |

Ringkasan §8A: Total: 20 gerakan. Terverifikasi (V): 4 gerakan. Belum teramati (B): 8 gerakan/elemen. Tidak ada di situs (X): 8 elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Try / Benchmarks / Arc & Dia / Release notes / Privacy / Terms / 404.
- **FAQ:** klik pertanyaan → jawaban terbuka (tidak diuji; jawaban lengkap tidak tercatat).
- **Donasi:** pilih preset atau isi "Monthly amount" → pilih "One-time / Monthly" → klik "Give..." (tidak diisi/dikirim saat observasi; alur setelah klik tidak tercatat).
- **Demo /try/:** klik tab sidebar → konten demo berganti (di build: konten placeholder berlabel; di situs asli: iframe live, interaksi tidak diklik saat observasi).
- **Download:** klik "Download" / "DOWNLOAD FOR MAC" / "DOWNLOAD FOR LINUX" / "More downloads →" → tujuan unduhan tidak diuji (file tidak diunduh saat observasi).
- **CLI:** salin command "curl -fsSL https://aldersystems34.example | bash" — command tidak dijalankan.
- Tidak ada alur form kontak, newsletter, sign-in, keranjang, atau checkout.

## 10. RESPONSIF

- Observasi hanya desktop (live, viewport desktop). Layout mobile/tablet BELUM DIVERIFIKASI — tidak ditebak.
- Build memakai layout yang sama dengan CSS yang menyusut ke satu kolom di layar sempit (perkiraan, bukan dari observasi).

## 11. YANG TIDAK ADA

- Tidak ada halaman pricing, matriks harga, toggle bulanan/tahunan, free plan/trial bernama.
- Tidak ada halaman About, Blog, Contact, Careers (semuanya 404).
- Tidak ada form kontak, newsletter, sign-in, atau pencarian.
- Tidak ada cookie banner, tombol consent, pop-up, atau modal.
- Tidak ada loader/preloader.
- Tidak ada elemen video, tombol play, autoplay, atau durasi.
- Tidak ada marquee, carousel, counter animasi, kata berputar, atau gerakan autoplay.
- Tidak ada alamat jalan, nomor telepon, atau baris copyright tahun/nama yang terlihat.
- Tidak ada tombol/link sign-in.
- Tidak ada preview gambar (atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate).

## 12. YANG BELUM PASTI

- Layout mobile/tablet; perataan persis H1 hero; nilai hex warna (semuanya perkiraan visual).
- Teks lengkap jawaban FAQ yang tertutup (hanya fragment yang terlihat yang dicatat di §7.7).
- Teks lengkap testimoni "What people say." (hanya ringkasan + kutipan "the arc team should've been building this" yang tercatat).
- Apa yang dibuka tombol "WATCH" di release notes; durasinya.
- Interaksi di dalam iframe demo live (tidak ada tab demo yang diklik); command CLI (tidak dijalankan); file download apa pun (tidak ada yang diunduh).
- Link eksternal (GitHub, Discord, GitHub Sponsors, Open Collective, Stripe, Greptile, Blacksmith, press kit, nightly build, pelaporan bug) — tujuan link tidak diklik.
- Jumlah kontributor persis di balik "10,000+ others".
- Animasi hover/scroll dan durasi loader apa pun (tidak ada loader yang teramati).
- Halaman apa pun di balik sign-in (tidak ada sign-in yang ditemukan).
- Disclaimer footer lengkap (hanya ringkasan yang tercatat di §7.11).
- Isi lengkap Privacy Policy dan Terms of Service (hanya ringkasan + section yang tercatat di §7.17–§7.18).
