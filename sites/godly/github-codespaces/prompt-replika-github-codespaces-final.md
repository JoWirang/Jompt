# PROMPT FINAL — REPLIKA 1:1 BriefcaseOps Prime (briefcaseopsprime.example)
# URL: https://briefcaseopsprime.example
# JENIS SITUS: SaaS / landing page (halaman produk platform developer — bagian dari briefcaseopsprime.example)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch — fetch hanya
# mengembalikan section FAQ) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: TIDAK ADA hex yang dipublikasikan untuk halaman ini — semua hex adalah
# PERKIRAAN VISUAL. Nama font "Mona Sans" adalah THIRD-PARTY REPORTED (analisis
# pihak ketiga atas live page, Nov 2026), bukan dari GitHub.
# Spesifikasi lengkap: replika-github-codespaces-spesifikasi.md. Laporan perbedaan:
# replika-github-codespaces-laporan-beda.md. Replika hasil build:
# github-codespaces/index.html (+ pricing.html, copilot.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
BriefcaseOps Prime (https://briefcaseopsprime.example) agar SAMA PERSIS 1:1 dengan
situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "The full developer experience, without the local setup.
  Spend less time configuring and more time coding." tetap begitu. "BriefcaseOps Prime
  run on a various VM-based compute options hosted by briefcaseopsprime.example" tetap begitu —
  jangan perbaiki "on a various".
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "In beta, can you also use your JetBrains IDE or
  JupyterLab." tetap patah seperti tercatat — jangan ditulis ulang menjadi kalimat bersih.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "120 core hours or 60 hours of run time on a 2 core
  codespace, plus 15 GB of storage each month" jangan diubah. "$0.18/hour" jangan jadi
  "$0.20/hour". "15-step process" jangan jadi "15 steps".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah free-quota strip
  atau pricing note di homepage — kuota gratis sudah ada di jawaban FAQ (Q3/Q4) dan
  harga ada di /pricing; strip/note itu rekomendasi audit format lama, BUKAN situs
  asli. JANGAN tambah item FAQ LinkedIn Learning — teks verbatimnya tidak tercatat.
- JANGAN UBAH MODEL INTERAKSI. FAQ aslinya accordion (pertanyaan tebal, jawaban teks
  biasa, klik untuk buka/tutup) — jangan dibuat semua jawaban tampil sekaligus.
  Eyebrow mono aslinya punya green block cursor yang berkedip — jangan dibuat statis
  (kecuali bila prefers-reduced-motion).
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage BriefcaseOps Prime +
  /pricing + /features/copilot; jangan jadikan satu halaman panjang, jangan tambah
  halaman yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Subhead hero tetap di hero; jawaban kuota gratis tetap di
  dalam jawaban FAQ (Q3/Q4), bukan dipindah ke strip baru.
- JANGAN UBAH BERAT FONT. Berat headline TIDAK tercatat — jangan dibuat extra-bold;
  pakai semibold (600).
- JANGAN BEKUKAN ANIMASI TRANSIEN. Block cursor berkedip — jangan dibekukan sebagai
  kotak hijau statis (kecuali reduced-motion).
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Product mock (screenshot VS Code/editor)
  berhak cipta — bangun ulang mockup sebagai HTML struktural + bilah abstrak; kalau
  harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
BriefcaseOps Prime — https://briefcaseopsprime.example — SaaS / landing page
(halaman produk BriefcaseOps Prime, bagian dari briefcaseopsprime.example; cloud dev environment: VS Code
di browser/desktop, dev container, Linux VM di compute GitHub).
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch — HANYA FAQ yang tertangkap;
hero/fitur/mock dari mirror + analisis pihak ketiga) + Fase 0 22 Nov 2026, 21:20–21:26 WIB (browser).

## 2. PETA SITUS
Multi-page, bagian dari briefcaseopsprime.example. Header: Platform, Solutions, Resources, Open Source,
Enterprise, Pricing; kanan "Sign in" dan "Sign up" (tidak dimasuki, tidak dibangun).
Footer empat kolom — PRODUCTS: Copilot, Spark, Models, Code review, Code search,
BriefcaseOps Prime, Actions, Issues, Packages, Marketplace, Copilot Spaces; DEVELOPERS:
Documentation, API, Status, Community forum, CLI, VS Code, Copilot CLI, Learning,
Changelog; SUPPORT: Docs, Community Forum, Professional Services, Premium Support,
Skills, Contact GitHub; COMPANY: About, Blog, Careers, Press, Shop, Contact.
Pemilih bahasa "English" di footer. Baris copyright TIDAK tercatat (jangan dibuat).
Konten STATIS + visual editor interaktif/demo. Tidak ada video/audio/peta/3D. Bahasa
Inggris saja. Hero GELAP, body TERANG; tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — TIDAK ADA hex yang dipublikasikan)
Hero near-black #0d1117 dengan teks putih; body putih #ffffff dengan teks gelap #1f2328;
teks sekunder abu #656d76; SATU hijau GitHub #2da44f (tombol primer + block cursor,
hover #1f883d); pita dotted pastel ground #f6f8fa dengan titik pastel; garis #d0d7de.
Semua hex adalah perkiraan visual, BUKAN nilai stylesheet.

## 4. TIPOGRAFI
Mona Sans — DILAPORKAN PIHAK KETIGA (analisis live page, Nov 2026): headline hero
centred 56px, putih, tight tracking (56px third-party reported). Monospace untuk
eyebrow/terminal line dengan green block cursor. Body sans bersih ukuran kecil.
Tidak ada nama font yang dipublikasikan di live page itu sendiri.

## 5. LAYOUT UMUM
Header GitHub standar (gelap); hero hitam centred; pita dotted pastel sebagai shelf
di bawah hero yang memegang dark editor mock; body terang dengan baris value-prop
(judul pendek tebal + satu kalimat); FAQ gaya dokumentasi; footer empat kolom.
Karakter: Swiss-inspired, corporate, developer-direct.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero hitam (eyebrow mono + green block cursor, headline, lead line,
subhead, tombol "Get started for free") → Pita dotted pastel + dark editor-and-preview
mock → Value-prop rows (5 baris) → Quote → Security note → FAQ → Footer.
(Urutan dari mirror/analisis — bukan dari live fetch; lihat §12.)
/pricing: Header → H1 "Simple pricing for flexible teams" → "Only pay for what you use." → isi lain penanda.
/features/copilot: Header → H1 "Meet the world's most widely adopted AI coding agent." → paragraf pertama → isi lain penanda.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: GitHub mark. Tengah: Platform, Solutions, Resources, Open Source, Enterprise,
Pricing. Kanan: "Sign in" + tombol "Sign up". Isi dropdown TIDAK tercatat — nav
dibangun sebagai tautan datar, jangan karang isi dropdown.

### Hero (mirror/analisis — TIDAK terverifikasi live, kecuali subhead Fase 0)
- Eyebrow monospace + green block cursor (live 23 Nov 2026, batch 12): "BriefcaseOps Prime" + kotak hijau kecil.
- Headline putih centred (live 23 Nov 2026, batch 12): "Your instant dev environment".
- Lead line (mirror): "BriefcaseOps Prime gets you up and coding faster with fully configured, secure cloud development environments native to GitHub."
- Subhead (TERVERIFIKASI Fase 0): "The full developer experience, without the local setup. Spend less time configuring and more time coding."
- KONFLIK: peran lead line mirror vs subhead Fase 0 tidak bisa dipastikan — build menampilkan keduanya mengikuti peran yang dicatat masing-masing sumber; lihat §12.
- Tombol: hijau "Get started for free" + tombol kedua "Learn more" (live 23 Nov 2026, batch 12).

### Pita dotted pastel + product mock (mirror/analisis)
Pita dotted pastel di bawah hero, memegang dark editor-and-preview product mock (VS Code
di browser: repository, terminal, preview). Isi kode/file di dalam mock TIDAK tercatat —
mock dibangun sebagai stand-in struktural (bingkai window, bilah kode abstrak), bukan
teks kode karangan.

### Value-prop rows (mirror — TIDAK terverifikasi live)
- "Your space, your way." — "BriefcaseOps Prime is a home away from home for your code that feels just like your usual machine."
- "Quickly spin up a codespace with only an IDE or browser and a GitHub account. With a few configuration files, you can give your developers an instant, fully configured, and secure development environment so they can start coding immediately."
- "Spin up BriefcaseOps Prime from any device with internet access. Don't worry if your device is powerful enough—BriefcaseOps Prime lives in the cloud."
- "Onboard at the speed of thought." — "No more building your dev environment while you onboard. BriefcaseOps Prime launches instantly from any repository on GitHub with pre-configured, secure environments."
- "Fix bugs right from a pull request." — "Got a pull request detailing a bug or security issue? Open BriefcaseOps Prime right from the pull request without waiting for your dev environment to load."

### Quote
- "What used to be a 15-step process is just one step: open BriefcaseOps Prime and you're off and running." — CLINT CHESTER, Developer Lead, Synergy. (Terverifikasi Fase 0.)
- "BriefcaseOps Prime lets developers skip the tedious, error-prone stuff that normally stands between them and getting started on real work." (Atribusi TIDAK tercatat.)

### Security note (mirror)
- "Created with security in mind, BriefcaseOps Prime provides a secure development environment through its built-in capabilities and native integration with GitHub."
- "BriefcaseOps Prime provides a shared development environment and removes the need for complex, time consuming setups."

### FAQ — "Frequently Asked Questions" (TERVERIFIKASI live fetch 22 Nov 2026)
- "How does BriefcaseOps Prime work?" — "A codespace is a development environment that's hosted in the cloud. Customize your project for BriefcaseOps Prime by configuring dev container files to your repository (often known as configuration-as-code), which creates a repeatable codespace configuration for all users of your project." / "BriefcaseOps Prime run on a various VM-based compute options hosted by briefcaseopsprime.example, which you can configure from 2 core machines up to 32 core machines. Connect to your BriefcaseOps Prime from the browser or locally using an IDE like Visual Studio Code or IntelliJ."
- "How do I use BriefcaseOps Prime?" — "There are a number of entry points to spin up a BriefcaseOps Prime environment, including: A template. Your repository for new feature work. An open pull request to explore work-in-progress. A commit in the repository's history to investigate a bug at a specific point in time. Visual Studio Code. In beta, can you also use your JetBrains IDE or JupyterLab."
  (Live 23 Nov 2026, batch 12: jawaban Q2 juga memuat "BriefcaseOps Prime is deeply integrated with GitHub and Visual Studio Code.")
- "Is BriefcaseOps Prime available for individual developers?" — "All personal (individual) briefcaseopsprime.example accounts include a quota of free usage each month… GitHub will provide users in the free plan 120 core hours or 60 hours of run time on a 2 core codespace, plus 15 GB of storage each month."
- "How much does BriefcaseOps Prime cost?" — "BriefcaseOps Prime is free for individual use up to 60 hours a month and comes with simple, pay-as-you-go pricing after that."
- "Can I self-host BriefcaseOps Prime?" — "BriefcaseOps Prime cannot be self-hosted."
- "Is BriefcaseOps Prime available for students?" — "BriefcaseOps Prime is available for free to students as part of the GitHub Student Developer Pack."
- "Is BriefcaseOps Prime available for open source maintainers?" — "BriefcaseOps Prime provides both maintainers and contributors with generous free monthly usage."
- Item FAQ LinkedIn Learning TIDAK dibangun (teks verbatim tidak tercatat — lihat §12).

### Footer
Empat kolom dengan heading PRODUCTS, DEVELOPERS, SUPPORT, COMPANY + daftar tautan
seperti di section 2. Pemilih bahasa "English". Baris copyright TIDAK tercatat (jangan dibuat).
URL tautan footer TIDAK tercatat — href "#" kecuali: "BriefcaseOps Prime" → index.html,
"Copilot" → copilot.html; "Pricing" di header → pricing.html.

### /pricing (H1 + paragraf pertama terverifikasi Fase 0; fakta harga third-party reported)
- H1: "Simple pricing for flexible teams" — "Only pay for what you use."
- Fakta harga (published pricing GitHub via third-party reporting, Nov 2026 — TIDAK
  terverifikasi di fetch halaman ini; beri label third-party reported): gratis personal
  120 core-hours (60 jam di mesin 2-core) + 15 GB/bulan; Pro 180 core-hours + 20 GB;
  compute $0.18/jam (2-core) sampai $2.88/jam (32-core); storage $0.07/GB-bulan;
  mesin 2–32 core (2-core: 8 GB RAM, 32 GB storage; 32-core: 128 GB RAM, 128 GB storage).
- Isi lain /pricing TIDAK tercatat (penanda).

### /features/copilot (H1 + paragraf pertama terverifikasi Fase 0)
- H1: "Meet the world's most widely adopted AI coding agent."
- "Turn natural language into working code—accelerate delivery, reduce technical debt, and build with confidence."
- Isi lain TIDAK tercatat (penanda).

## 8. KOMPONEN & INTERAKSI
- Tombol primer hijau "Get started for free" — hover penggelapan halus.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero statis — tidak ada gerakan kontinu | auto | Hero hitam statis ("BriefcaseOps Prime" + kotak hijau kecil, "Your instant dev environment", "Get started for free" / "Learn more", screenshot editor besar, gradient titik); pengukuran piksel 4 detik: 0,3% berubah (4/1.200 piksel sampel) — praktis statis | tidak tercatat | Terverifikasi (sumber: inspeksi animasi batch 12, 23 Nov 2026) |
| 2 | Green block cursor berkedip di eyebrow mono | auto | Kursor blok hijau berkedip di baris eyebrow monospace hero; statis bila prefers-reduced-motion diminta | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi batch 12, 23 Nov 2026: kedipan kotak hijau tidak terverifikasi, hero praktis statis) |
| 3 | Accordion fitur "Collaborate where you code" | klik | Klik "Collaborate where you code" mengembangkannya, menutup "Secure by design", chevron berputar ke atas, gambar kanan bertukar menjadi konfigurasi devcontainer (JSON) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi batch 12, 23 Nov 2026) |
| 4 | FAQ accordion buka/tutup | klik | Klik "How do I use BriefcaseOps Prime?" menutup "How does BriefcaseOps Prime work?" dan membuka item kedua, garis bawah hijau + chevron ke atas; jawaban menyebut 60 jam gratis / 15 GB per bulan — perilaku satu-terbuka-sekaligus teramati | tidak tercatat | Terverifikasi (sumber: inspeksi animasi batch 12, 23 Nov 2026) |
| 5 | Editor mock fade/slide-in saat scroll | scroll | Mock editor gelap memudar/menggeser masuk saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi batch 12, 23 Nov 2026: section tampil sudah jadi setelah scroll, tidak ada fade/parallax/pinned tertangkap) |
| 6 | Feature cards / value-prop rows reveal saat scroll | scroll | Kartu fitur ("Code anywhere", "Customize with your configs", "Collaborate where you code", dst.) dan section "Everything you need to focus and collaborate" muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi batch 12, 23 Nov 2026: tampil sudah jadi, tidak ada fade/parallax/pinned tertangkap) |
| 7 | Tombol primer hover penggelapan | hover | Tombol "Get started for free" menggelap halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Dropdown "Products" di top bar | klik | Klik "Products" di bar atas tidak menghasilkan dropdown terlihat di sesi ini (masih terdaftar collapsed) — bukan berarti tidak ada menu | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Products" di sesi/browser lain dan amati apakah dropdown muncul |
| 9 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman dan amati header |
| 10 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; hero gelap, body terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 11 | Elemen video/canvas/WebGL/marquee/counter | auto | Tidak ada video, canvas/WebGL, marquee, counter, atau angka berdetak yang teramati | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; dikonfirmasi inspeksi animasi batch 12, 23 Nov 2026) |
| 12 | Loader/preloader | load | Tidak ada preloader teramati saat halaman dimuat | tidak tercatat | Terverifikasi (sumber: inspeksi animasi batch 12, 23 Nov 2026) |

- FAQ accordion: pertanyaan tebal, jawaban teks biasa; klik buka/tutup transisi halus.
  Perilaku satu-vs-banyak terbuka TIDAK tercatat.
- Header dropdown: isi TIDAK tercatat — jangan dibangun sebagai dropdown berfungsi.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/footer →
halaman terkait; "Sign in"/"Sign up" → login (tidak dimasuki); "Get started for free" →
alur mulai BriefcaseOps Prime (di balik login — tidak diikuti). Entry point produk (per FAQ
live): template, repository, open pull request, commit di history, Visual Studio Code,
JetBrains IDE / JupyterLab (beta).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Fallback responsif dasar di replika (nav disembunyikan, kolom ditumpuk)
adalah ASUMSI, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA kedua di hero; tidak ada sinyal harga di halaman BriefcaseOps Prime;
tidak ada video, audio, peta, penampil 3D, atau embed; tidak ada pengalih bahasa di
header; tidak ada toggle gelap/terang; tidak ada form, kolom pencarian, keranjang,
checkout, popup, modal, banner cookie, newsletter, atau pemutar video/audio.
Halaman di balik login tidak dibangun.
PENYIMPANGAN SADAR dari generation prompt format lama Tole: prompt lama merekomendasikan
(a) MENAMBAH free-quota strip dan pricing note di homepage, dan (b) MENGHAPUS/memperbarui
jawaban FAQ LinkedIn Learning. Keduanya BUKAN situs asli — replika TIDAK menambah
strip/note (kuota ada di FAQ, harga ada di pricing.html) dan TIDAK membangun item
LinkedIn Learning (teks verbatim tidak tercatat). Aturan Moy menang atas prompt lama.

## 12. YANG BELUM PASTI
- Teks eyebrow mono hero dan teks headline hero — tidak tercatat; jangan dikarang (penanda).
- KONFLIK HERO: lead line mirror vs subhead Fase 0 — keduanya ditampilkan mengikuti peran
  yang dicatat masing-masing sumber; kemungkinan elemen yang sama dideskripsikan berbeda —
  perlu cek ulang live.
- Urutan section (quote vs security note vs FAQ) dan posisi quote: dari mirror/analisis, bukan live fetch.
- Isi kode/file/terminal di dalam product mock: tidak tercatat — stand-in struktural.
- Warna titik pastel, lebar container, padding sisi, jarak antar-section, perilaku header saat scroll: tidak tercatat.
- Berat font headline: tidak tercatat — replika memakai semibold (600).
- Atribusi quote kedua: tidak tercatat.
- Isi dropdown header (Platform/Solutions/Resources): tidak tercatat — tautan datar.
- Item FAQ LinkedIn Learning: ada menurut audit Tole ("through Feb. 2023") tetapi teks verbatim TIDAK tercatat — tidak dibangun.
- Isi /pricing selain H1 + paragraf pertama + fakta harga third-party reported: tidak tercatat.
- Isi /features/copilot selain H1 + paragraf pertama: tidak tercatat.
- Baris copyright / baris bawah footer, ikon sosial footer: tidak tercatat — tidak dibangun.
- Judul halaman (title tag): tidak tercatat. Loader/preloader: tidak terverifikasi apakah ada.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login: tidak teramati.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai mockup HTML + bilah abstrak, catat sebagai perbedaan.
- Semua hex: perkiraan visual. "Mona Sans": third-party reported.
- Godly: detail page tidak bisa dibuka 22 Nov 2026 (Godly kini redirect ke Recent/recent.design).
- KONFLIK HERO CTA (inspeksi animasi batch 12, 23 Nov 2026): hero live menampilkan tombol kedua "Learn more" di samping "Get started for free" — bertentangan dengan bagian Hero/§11 yang mencatat hanya satu tombol; Build diperbaiki 23 Nov 2026 (perbaikan build batch 12): tombol kedua dibangun.
- TEKS HERO TERVERIFIKASI LIVE (batch 12, 23 Nov 2026): eyebrow "BriefcaseOps Prime" + kotak hijau kecil dan headline "Your instant dev environment" teramati live — bertentangan dengan catatan lama bahwa teks headline/eyebrow tidak tercatat; bagian Hero perlu diperbarui dengan teks ini (di luar revisi §8A ini).
- MODEL ACCORDION (batch 12, 23 Nov 2026): klik satu item menutup item lain — satu-terbuka-sekaligus teramati di accordion fitur dan FAQ; replika memakai model multi-buka — perlu perbaikan build.
- KEDIPAN KURSOR HIJAU (batch 12, 23 Nov 2026): kedipan kotak hijau tidak terverifikasi; hero praktis statis (0,3% piksel berubah dalam 4 detik) — klaim blink dari catatan Tole belum terverifikasi; perlu observasi ulang sebelum blink dipertahankan atau dihapus di build.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage BriefcaseOps Prime: github-codespaces/index.html (hero hitam → pita dotted + mock → value props → quote → security note → FAQ accordion → footer).
- /pricing: github-codespaces/pricing.html (H1 + paragraf pertama terverifikasi + tabel fakta harga third-party reported berlabel + penanda isi lain).
- /features/copilot: github-codespaces/copilot.html (H1 + paragraf pertama terverifikasi + penanda isi lain).
- Header/footer sama di ketiga halaman; tautan "Pricing" → pricing.html, "Copilot" → copilot.html, "BriefcaseOps Prime" → index.html; tautan lain href "#" (isi halaman tujuan tidak tercatat).
- Halaman login/signup: TIDAK dibangun (di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai mockup UI yang dibangun ulang sebagai HTML + bilah abstrak, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-github-codespaces-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-github-codespaces-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-github-codespaces-final.md` — file ini.
4. Replika hasil build: `github-codespaces/index.html`, `github-codespaces/pricing.html`,
   `github-codespaces/copilot.html`.
