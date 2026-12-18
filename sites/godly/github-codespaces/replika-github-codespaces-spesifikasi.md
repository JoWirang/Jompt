# SPESIFIKASI REPLIKA — BriefcaseOps Prime (briefcaseopsprime.example)
# URL: https://briefcaseopsprime.example
# JENIS SITUS: SaaS / landing page (halaman produk platform developer — bagian dari briefcaseopsprime.example)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site — fetch hanya
# mengembalikan section FAQ; hero, feature section, pricing dan footer TIDAK tertangkap).
# Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser, godly-fase-0-batch1).
# Catatan: TIDAK ADA hex yang dipublikasikan untuk halaman ini — warna dideskripsikan
# dengan kata-kata saja di catatan Tole; semua hex di bawah ini adalah PERKIRAAN VISUAL
# dan ditandai di tiap tempat muncul. Nama font "Mona Sans" adalah THIRD-PARTY REPORTED
# (analisis pihak ketiga atas live page, Nov 2026), BUKAN dari GitHub dan BUKAN dari
# observasi visual.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/04-github-codespaces/prompt.md (Fase 1
# Tole) dan ~/workspace/replika-website-tole/godly-fase-0-batch1-2026-11-22.md §3 (Fase 0).
# Aturan konflik: bila catatan Tole (mirror/analisis) berbeda dengan Fase 0 (observasi
# browser live), build mengikuti FASE 0; konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: BriefcaseOps Prime
- URL: https://briefcaseopsprime.example
- JENIS SITUS: SaaS / landing page — halaman produk BriefcaseOps Prime, bagian dari briefcaseopsprime.example. BriefcaseOps Prime adalah cloud development environment (VS Code di browser/desktop, dev container, Linux VM di compute GitHub).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site yang HANYA mengembalikan section "Frequently Asked Questions" (68 baris); hero, feature section, pricing dan footer TIDAK terverifikasi di live fetch — bagian itu (ditandai "(mirror/analisis)" di bawah) berasal dari full-page mirror URL yang sama dan analisis pihak ketiga (Where Do I Run This, EveryDev.ai, Nov 2026), bukan dari live fetch. Fase 0 dari pembukaan homepage + 2 halaman anak di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bagian dari briefcaseopsprime.example.
- Header (terverifikasi di Fase 0): Platform, Solutions, Resources, Open Source, Enterprise, Pricing. Kanan: "Sign in" dan "Sign up".
  - Isi dropdown Platform/Solutions/Resources TIDAK tercatat di kedua sumber — lihat section 12.
  - Label nav di atas berasal dari Fase 0 (catatan Fase 1 Tole TIDAK memverifikasi label nav — text fetch tidak mengembalikan label nav).
- Footer (terverifikasi di Fase 0, empat kolom dengan heading):
  - PRODUCTS: Copilot, Spark, Models, Code review, Code search, BriefcaseOps Prime, Actions, Issues, Packages, Marketplace, Copilot Spaces.
  - DEVELOPERS: Documentation, API, Status, Community forum, CLI, VS Code, Copilot CLI, Learning, Changelog.
  - SUPPORT: Docs, Community Forum, Professional Services, Premium Support, Skills, Contact GitHub.
  - COMPANY: About, Blog, Careers, Press, Shop, Contact.
  - Pemilih bahasa "English" di footer (terverifikasi Fase 0). Baris copyright / baris bawah footer TIDAK tercatat — lihat section 12.
- Halaman yang direplikasi dulu (per Fase 0): halaman BriefcaseOps Prime ini, /pricing, /features/copilot.
  - /pricing: H1 "Simple pricing for flexible teams", paragraf pertama "Only pay for what you use." (terverifikasi Fase 0).
  - /features/copilot: H1 "Meet the world's most widely adopted AI coding agent.", paragraf pertama "Turn natural language into working code—accelerate delivery, reduce technical debt, and build with confidence." (terverifikasi Fase 0).
  - Isi lain kedua halaman anak TIDAK tercatat — lihat section 12.
- Halaman login/paywall: "Sign in" dan "Sign up" di header — tidak dimasuki, tidak dibangun.
- Sifat konten: sebagian besar konten marketing STATIS, dengan visual kode/editor interaktif dan demo BriefcaseOps Prime. Tidak ada video, audio, peta, atau 3D yang terlihat di halaman. Bahasa: Inggris, dengan pemilih "English" di footer. Hero GELAP, body TERANG; tidak ada toggle gelap/terang terlihat.
- Catatan fetch: live text fetch 22 Nov 2026 hanya mengembalikan FAQ — halaman di atas FAQ kemungkinan besar di-render via JS (per catatan Tole).

## 3. PALET WARNA (perkiraan visual — TIDAK ADA hex yang dipublikasikan untuk halaman ini)
- Hero: hitam pekat (near-black) — perkiraan visual #0d1117 — dengan headline putih.
- Body: putih — perkiraan visual #ffffff — dengan teks gelap — perkiraan visual #1f2328.
- Teks sekunder: abu sedang — perkiraan visual #656d76.
- Aksen: SATU hijau GitHub sebagai satu-satunya warna aksi — dipakai pada tombol primer "Get started for free" dan block cursor di eyebrow mono — perkiraan visual #2da44f (tombol) / #1f883d (hover).
- Pita dotted pastel di bawah hero: ground terang dengan titik-titik pastel lembut — perkiraan visual ground #f6f8fa; warna titik pastel persis TIDAK tercatat.
- Pricing (per analisis pihak ketiga): layout putih dengan kolom plan ber-garis (ruled) dan tombol hijau.
- Tidak ada warna lain; tidak ada gradien kecuali detail pastel dotted band (per catatan Tole: filter "gradient" di feed Godly merujuk ke pastel dotted band / detail gradien di belakang product mock, bukan gradien latar halaman).
- SEMUA hex di atas adalah perkiraan visual, BUKAN nilai dari stylesheet — jangan diklaim sebagai nilai terverifikasi.

## 4. TIPOGRAFI
- Sistem marketing Mona Sans GitHub — DILAPORKAN PIHAK KETIGA (analisis live page, Nov 2026), bukan dipublikasikan GitHub: headline hero centred, 56px, putih, tight tracking (nilai 56px third-party reported).
- Wajah monospace dipakai untuk eyebrow / terminal line dengan green block cursor.
- Body copy: sans bersih ukuran kecil.
- Tidak ada nama font yang dipublikasikan di live page itu sendiri — jangan karang nama font lain; "Mona Sans" di atas adalah nilai third-party reported.
- Berat font: headline TIDAK tercatat beratnya — jangan dibuat extra-bold; pakai semibold/medium yang teramati dari karakter desain (lihat section 12).
- Radius sudut: tombol primer membulat kecil; product mock berbingkai. Bayangan: tidak tercatat. Divider: garis tipis (ruled) di pricing.

## 5. LAYOUT UMUM
- Header situs GitHub standar (gelap) di atas; hero hitam centred dengan tipe rata tengah; pita dotted pastel sebagai "shelf" visual di bawah hero yang memegang product mock editor gelap; body terang dengan baris value-prop (judul pendek tebal + satu kalimat); FAQ gaya dokumentasi; footer empat kolom.
- Karakter visual: Swiss-inspired, corporate, developer-direct — halaman terlihat seperti code editor, bukan ilustrasi marketing. Konsistensi tinggi dalam sistem marketing GitHub (Mona Sans, hitam/putih/hijau, ruled divider), tetapi konsistensi halaman di atas FAQ tidak bisa diverifikasi dari live fetch.
- Lebar maksimum container, padding sisi, dan jarak antar-section TIDAK tercatat di kedua sumber — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Halaman BriefcaseOps Prime (atas ke bawah) — mengikuti urutan di generation prompt Tole, yang disusun dari mirror/analisis:
1. Header / nav (logo GitHub, Platform, Solutions, Resources, Open Source, Enterprise, Pricing, Sign in, Sign up)
2. Hero hitam — eyebrow mono + green block cursor, headline, lead line, subhead, tombol hijau "Get started for free"
3. Pita dotted pastel dengan dark editor-and-preview product mock
4. Value-prop rows (5 baris: "Your space, your way." dst.)
5. Quote (Clint Chester + satu quote kedua tanpa atribusi tercatat)
6. Security note (2 kalimat)
7. FAQ — "Frequently Asked Questions" (7 Q&A, TERVERIFIKASI live)
8. Footer — empat kolom (PRODUCTS, DEVELOPERS, SUPPORT, COMPANY) + pemilih bahasa "English"
Halaman /pricing (atas ke bawah): Header → H1 "Simple pricing for flexible teams" → paragraf "Only pay for what you use." → isi lain TIDAK tercatat (penanda).
Halaman /features/copilot (atas ke bawah): Header → H1 "Meet the world's most widely adopted AI coding agent." → paragraf "Turn natural language into working code—accelerate delivery, reduce technical debt, and build with confidence." → isi lain TIDAK tercatat (penanda).
- CATATAN: urutan relatif quote vs security note vs FAQ adalah urutan dari mirror/analisis, BUKAN dari live fetch (live fetch hanya mengembalikan FAQ) — lihat section 12.

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: GitHub mark (logo). Tengah: Platform, Solutions, Resources, Open Source, Enterprise, Pricing.
- Kanan: tautan "Sign in" dan tombol "Sign up".
- Isi dropdown (bila ada) TIDAK tercatat — nav dibangun sebagai tautan datar; jangan karang isi dropdown.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa di header.

### 7.2 Hero (mirror/analisis — TIDAK terverifikasi di live fetch, kecuali subhead yang terverifikasi Fase 0)
- Latar hitam, teks rata tengah.
- Eyebrow monospace (live 23 Nov 2026, batch 12): "BriefcaseOps Prime" + kotak hijau kecil.
- Headline (teks besar putih, centred; live 23 Nov 2026, batch 12): "Your instant dev environment".
- Lead line (mirror — TIDAK terverifikasi live): "BriefcaseOps Prime gets you up and coding faster with fully configured, secure cloud development environments native to GitHub."
- Subhead hero (TERVERIFIKASI Fase 0, verbatim): "The full developer experience, without the local setup. Spend less time configuring and more time coding."
- KONFLIK (lihat section 12): kalimat mirror ("BriefcaseOps Prime gets you up and coding faster…") dan subhead Fase 0 ("The full developer experience…") keduanya tercatat sebagai teks hero tetapi perannya (headline vs lead vs subhead) tidak bisa dipastikan dari kedua sumber — build menampilkan keduanya (mirror sebagai lead line, Fase 0 sebagai subhead) mengikuti peran yang dicatat masing-masing sumber.
- Tombol: hijau "Get started for free" + tombol kedua "Learn more" (live 23 Nov 2026, batch 12).
- TIDAK ADA teks/angka/statistik lain di hero yang tercatat.

### 7.3 Pita dotted pastel + product mock (mirror/analisis — TIDAK terverifikasi live)
- Pita dotted pastel di bawah hero, memegang dark editor-and-preview product mock (VS Code di browser: repository, terminal, dan preview).
- Isi kode/file di dalam mock TIDAK tercatat (nama file, isi kode, isi terminal) — mock dibangun sebagai stand-in struktural (bingkai window, bilah kode abstrak), bukan teks kode karangan — lihat section 12 dan laporan verifikasi.
- Caption mock: tidak tercatat.

### 7.4 Value-prop rows (mirror — TIDAK terverifikasi live)
- Format tiap baris: judul pendek tebal (lead line) + satu kalimat.
- Baris 1: "Your space, your way." — "BriefcaseOps Prime is a home away from home for your code that feels just like your usual machine."
- Baris 2 (tanpa judul pendek terpisah — satu kalimat): "Quickly spin up a codespace with only an IDE or browser and a GitHub account. With a few configuration files, you can give your developers an instant, fully configured, and secure development environment so they can start coding immediately."
- Baris 3 (tanpa judul pendek terpisah — satu kalimat): "Spin up BriefcaseOps Prime from any device with internet access. Don't worry if your device is powerful enough—BriefcaseOps Prime lives in the cloud."
- Baris 4: "Onboard at the speed of thought." — "No more building your dev environment while you onboard. BriefcaseOps Prime launches instantly from any repository on GitHub with pre-configured, secure environments."
- Baris 5: "Fix bugs right from a pull request." — "Got a pull request detailing a bug or security issue? Open BriefcaseOps Prime right from the pull request without waiting for your dev environment to load."

### 7.5 Quote
- Quote 1 (mirror + terverifikasi Fase 0, verbatim): "What used to be a 15-step process is just one step: open BriefcaseOps Prime and you're off and running." — CLINT CHESTER, Developer Lead, Synergy.
- Quote 2 (mirror — TIDAK terverifikasi live; atribusi TIDAK tercatat): "BriefcaseOps Prime lets developers skip the tedious, error-prone stuff that normally stands between them and getting started on real work."
- Posisi quote di halaman (di antara value-prop mana) TIDAK tercatat — lihat section 12.

### 7.6 Security note (mirror — TIDAK terverifikasi live)
- "Created with security in mind, BriefcaseOps Prime provides a secure development environment through its built-in capabilities and native integration with GitHub."
- "BriefcaseOps Prime provides a shared development environment and removes the need for complex, time consuming setups."

### 7.7 FAQ — "Frequently Asked Questions" (TERVERIFIKASI di live fetch 22 Nov 2026 — salin verbatim, termasuk typo/ejaan asli)
- Q1: "How does BriefcaseOps Prime work?"
  - A1a: "A codespace is a development environment that's hosted in the cloud. Customize your project for BriefcaseOps Prime by configuring dev container files to your repository (often known as configuration-as-code), which creates a repeatable codespace configuration for all users of your project."
  - A1b: "BriefcaseOps Prime run on a various VM-based compute options hosted by briefcaseopsprime.example, which you can configure from 2 core machines up to 32 core machines. Connect to your BriefcaseOps Prime from the browser or locally using an IDE like Visual Studio Code or IntelliJ." — PERTAHANKAN "on a various" apa adanya (typo/ejaan asli, jangan diperbaiki).
- Q2: "How do I use BriefcaseOps Prime?"
  - A2 (verbatim): "There are a number of entry points to spin up a BriefcaseOps Prime environment, including: A template. Your repository for new feature work. An open pull request to explore work-in-progress. A commit in the repository's history to investigate a bug at a specific point in time. Visual Studio Code. In beta, can you also use your JetBrains IDE or JupyterLab." — PERTAHANKAN kalimat terakhir yang patah/hedged itu apa adanya ("In beta, can you also use your JetBrains IDE or JupyterLab."), jangan ditulis ulang menjadi kalimat bersih.
- REVISI 23 NOV 2026 (observasi live, batch 12): jawaban live untuk Q2 juga memuat kalimat "BriefcaseOps Prime is deeply integrated with GitHub and Visual Studio Code." — kalimat ini tidak ada di fetch Fase 0; build menampilkan kalimat tersebut sebagai bagian jawaban Q2.
- Q3: "Is BriefcaseOps Prime available for individual developers?"
  - A3: "All personal (individual) briefcaseopsprime.example accounts include a quota of free usage each month… GitHub will provide users in the free plan 120 core hours or 60 hours of run time on a 2 core codespace, plus 15 GB of storage each month." — elipsis "…" seperti tercatat.
- Q4: "How much does BriefcaseOps Prime cost?"
  - A4: "BriefcaseOps Prime is free for individual use up to 60 hours a month and comes with simple, pay-as-you-go pricing after that."
- Q5: "Can I self-host BriefcaseOps Prime?"
  - A5: "BriefcaseOps Prime cannot be self-hosted."
- Q6: "Is BriefcaseOps Prime available for students?"
  - A6: "BriefcaseOps Prime is available for free to students as part of the GitHub Student Developer Pack."
- Q7: "Is BriefcaseOps Prime available for open source maintainers?"
  - A7: "BriefcaseOps Prime provides both maintainers and contributors with generous free monthly usage."
- CATATAN: audit Tole menyebut SATU item FAQ tambahan — "How do I access BriefcaseOps Prime with LinkedIn Learning?" (jawaban menyebut akses gratis "through Feb. 2023") — tetapi teks verbatim pertanyaan/jawaban itu TIDAK tercatat di kedua sumber, jadi item itu TIDAK dibangun; lihat section 12.

### 7.8 Footer
- Empat kolom dengan heading (urutan seperti di Fase 0): PRODUCTS, DEVELOPERS, SUPPORT, COMPANY.
  - PRODUCTS: Copilot, Spark, Models, Code review, Code search, BriefcaseOps Prime, Actions, Issues, Packages, Marketplace, Copilot Spaces.
  - DEVELOPERS: Documentation, API, Status, Community forum, CLI, VS Code, Copilot CLI, Learning, Changelog.
  - SUPPORT: Docs, Community Forum, Professional Services, Premium Support, Skills, Contact GitHub.
  - COMPANY: About, Blog, Careers, Press, Shop, Contact.
- Pemilih bahasa "English" di footer.
- Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat — tidak dibangun.
- URL tiap tautan footer TIDAK tercatat — tautan dibangun sebagai href "#" kecuali: "BriefcaseOps Prime" → halaman BriefcaseOps Prime ini (index.html), "Copilot" → copilot.html; "Pricing" di header → pricing.html.
- Ikon sosial media di footer: TIDAK tercatat — tidak dibangun.

### 7.9 Halaman /pricing (hanya H1 + paragraf pertama terverifikasi Fase 0)
- H1 (verbatim): "Simple pricing for flexible teams"
- Paragraf pertama (verbatim): "Only pay for what you use."
- Fakta harga berikut berasal dari PUBLISHED PRICING GitHub via third-party reporting (Nov 2026) — TIDAK terverifikasi di fetch halaman ini; ditampilkan di pricing.html sebagai tabel fakta dengan label third-party reported, BUKAN sebagai copy homepage:
  - Kuota gratis personal: 120 core-hours (60 jam di mesin 2-core) + 15 GB storage/bulan.
  - Pro: 180 core-hours + 20 GB.
  - Compute: dari $0.18/jam (2-core) sampai $2.88/jam (32-core).
  - Storage: $0.07/GB-bulan.
  - Mesin: 2–32 core (2-core: 8 GB RAM, 32 GB storage; sampai 32-core: 128 GB RAM, 128 GB storage).
- Isi lain halaman /pricing TIDAK tercatat — penanda, jangan dikarang.

### 7.10 Halaman /features/copilot (hanya H1 + paragraf pertama terverifikasi Fase 0)
- H1 (verbatim): "Meet the world's most widely adopted AI coding agent."
- Paragraf pertama (verbatim): "Turn natural language into working code—accelerate delivery, reduce technical debt, and build with confidence."
- Isi lain halaman /features/copilot TIDAK tercatat — penanda, jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Tombol primer hijau "Get started for free" — hover: penggelapan halus (per generation prompt Tole; perilaku hover persis TIDAK terverifikasi live).
- Eyebrow mono: green block cursor BERKEDIP (animasi blink); hormati prefers-reduced-motion — cursor statis bila reduced motion diminta.
- Product mock: fade/slide-in saat scroll (per generation prompt Tole; TIDAK terverifikasi live — tampilkan sebagai reveal sederhana).
- Value-prop rows: reveal saat scroll (per generation prompt Tole; TIDAK terverifikasi live).
- FAQ accordion: pertanyaan tebal, jawaban teks biasa; klik untuk buka/tutup dengan transisi halus (model accordion — satu-satunya section yang terverifikasi live; perilaku buka/tutup persisnya — satu terbuka sekaligus atau bisa banyak — TIDAK tercatat; replika memakai accordion yang bisa membuka banyak item).
- Pricing: layout putih, kolom plan ber-garis (ruled), tombol hijau (per analisis pihak ketiga).
- Header dropdown: isi TIDAK tercatat — jangan dibangun sebagai dropdown berfungsi; tautan datar saja.
- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat di kedua sumber. Filter/sort/search, pagination/load more/infinite scroll — tidak ada yang tercatat di halaman ini.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.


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
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di halaman ini. Satu-satunya alur: navigasi — klik tautan nav/footer → halaman terkait; klik "Sign in" / "Sign up" → halaman login (tidak dimasuki saat observasi, tidak dibangun); klik "Get started for free" → alur mulai BriefcaseOps Prime (di balik login — tidak diikuti).
- Entry point produk (per FAQ live): template, repository, open pull request, commit di history, Visual Studio Code, JetBrains IDE / JupyterLab (beta).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (nav menumpuk, kolom ditumpuk di bawah 720px) — fallback ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA kedua di hero (hanya "Get started for free"); tidak ada sinyal harga di halaman BriefcaseOps Prime (harga hanya di /pricing).
- Tidak ada video, audio, peta, penampil 3D, atau embed di halaman ini (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa di header; tidak ada toggle gelap/terang (hero gelap + body terang adalah desain tetap halaman, bukan mode yang bisa diubah).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di halaman ini.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pemutar video/audio.
- Halaman di balik login (Sign in / Sign up, alur mulai BriefcaseOps Prime) tidak dibangun; hanya dicatat sebagai batasan.
- PENYIMPANGAN SADAR dari generation prompt format lama Tole: prompt lama itu merekomendasikan (a) MENAMBAH free-quota strip dan pricing note di homepage sebagai "fix" audit, dan (b) MENGHAPUS/memperbarui jawaban FAQ LinkedIn Learning. Keduanya BUKAN situs asli: (a) kuota gratis sudah tercantum di jawaban FAQ live (Q3/Q4) dan fakta harga ada di pricing.html — replika TIDAK menambah strip/note baru di homepage; (b) teks verbatim FAQ LinkedIn Learning tidak tercatat, jadi item itu tidak dibangun sama sekali (bukan "diperbarui" dengan karangan). Aturan Moy melarang menambah/mengubah — replika mengikuti situs live, bukan rekomendasi audit. Penyimpangan ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- Teks eyebrow mono hero — TERVERIFIKASI live 23 Nov 2026 (batch 12): "BriefcaseOps Prime" + kotak hijau kecil.
- Teks headline hero verbatim — TERVERIFIKASI live 23 Nov 2026 (batch 12): "Your instant dev environment"; eyebrow "BriefcaseOps Prime" + kotak hijau kecil. Build memakai teks live ini.
- KONFLIK HERO: kalimat mirror "BriefcaseOps Prime gets you up and coding faster with fully configured, secure cloud development environments native to GitHub." tercatat sebagai "lead line", sedangkan Fase 0 mencatat "The full developer experience, without the local setup. Spend less time configuring and more time coding." sebagai "subhead hero". Keduanya ditampilkan di replika mengikuti peran yang dicatat masing-masing sumber; kemungkinan keduanya adalah elemen yang sama yang dideskripsikan berbeda, atau dua elemen berbeda — perlu cek ulang live di browser.
- Urutan section (quote vs security note vs FAQ) dan posisi quote di antara value-prop: dari mirror/analisis, bukan live fetch — perlu verifikasi live.
- Isi kode/file/terminal di dalam product mock: tidak tercatat — mock dibangun sebagai stand-in struktural (bilah abstrak), bukan teks kode karangan.
- Warna titik pastel di pita dotted band, lebar container, padding sisi, jarak antar-section, perilaku header saat scroll: tidak tercatat.
- Berat font headline: tidak tercatat — jangan klaim; replika memakai semibold (600).
- Atribusi quote kedua ("BriefcaseOps Prime lets developers skip the tedious, error-prone stuff…"): tidak tercatat.
- Isi dropdown header (Platform/Solutions/Resources): tidak tercatat — dibangun sebagai tautan datar.
- Item FAQ LinkedIn Learning: ada menurut audit Tole (jawaban menyebut "through Feb. 2023" — tanggal kedaluwarsa 2023 di halaman 2026) tetapi teks verbatim TIDAK tercatat — tidak dibangun; perlu observasi ulang untuk salinan verbatim sebelum ditambahkan.
- Isi halaman /pricing selain H1 + paragraf pertama + fakta harga third-party reported: tidak tercatat (kolom plan, nama plan, CTA pricing persis, FAQ pricing).
- Isi halaman /features/copilot selain H1 + paragraf pertama: tidak tercatat.
- Baris copyright / baris bawah footer, ikon sosial footer: tidak tercatat — tidak dibangun.
- Judul halaman (title tag): tidak tercatat di kedua sumber.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: Sign in / Sign up dan alur mulai BriefcaseOps Prime — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai harga/kuota adalah snapshot observasi 22 Nov 2026 (dan fakta pricing third-party reported Nov 2026).
- Foto/gambar berhak cipta: product mock (screenshot VS Code/editor) dan foto tidak bisa disalin mentah — replika memakai mockup UI yang dibangun ulang sebagai HTML + bilah abstrak, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Semua nilai hex: perkiraan visual, bukan dari stylesheet. Nama font "Mona Sans": third-party reported, bukan dari GitHub.
- Godly: entri galeri mengkurasi halaman ini; detail page Godly tidak bisa dibuka 22 Nov 2026 (Godly kini redirect ke Recent/recent.design) — tidak ada konten tambahan dari Godly.
- KONFLIK HERO CTA (inspeksi animasi batch 12, 23 Nov 2026): hero live menampilkan tombol kedua "Learn more" di samping "Get started for free" — bertentangan dengan §7.2/§11 yang mencatat hanya satu tombol; Build diperbaiki 23 Nov 2026 (perbaikan build batch 12): tombol kedua dibangun.
- TEKS HERO TERVERIFIKASI LIVE (batch 12, 23 Nov 2026): eyebrow "BriefcaseOps Prime" + kotak hijau kecil dan headline "Your instant dev environment" teramati live — bertentangan dengan catatan lama di §12 bahwa teks headline/eyebrow tidak tercatat; §7.2 diperbarui 23 Nov 2026 dengan teks live ini.
- MODEL ACCORDION (batch 12, 23 Nov 2026): klik satu item menutup item lain — satu-terbuka-sekaligus teramati di accordion fitur dan FAQ; Build diperbaiki 23 Nov 2026 (perbaikan build batch 12): model single-open dibangun.
- KEDIPAN KURSOR HIJAU (batch 12, 23 Nov 2026): kedipan kotak hijau tidak terverifikasi; hero praktis statis (0,3% piksel berubah dalam 4 detik) — klaim blink dari catatan Tole belum terverifikasi; perlu observasi ulang sebelum blink dipertahankan atau dihapus di build.
- JAWABAN FAQ Q2 (observasi live, batch 12, 23 Nov 2026): jawaban live untuk "How do I use BriefcaseOps Prime?" memuat kalimat "BriefcaseOps Prime is deeply integrated with GitHub and Visual Studio Code." — tidak ada di fetch Fase 0 (§7.7); §7.7 diperbarui dan build menampilkan kalimat tersebut.
