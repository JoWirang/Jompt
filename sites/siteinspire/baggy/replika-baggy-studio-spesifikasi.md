# Spesifikasi Replika 1:1 — Monolith Atelier Co

- **URL:** https://monolithatelierco.example
- **JENIS SITUS:** Situs studio web design & Monolith Atelier Co — studio yang bekerja sama dengan desainer untuk membangun website
- **Tanggal observasi:** 28 Nov 2026, ~03:24–03:26 Makkah, Env 1, live browser, load 2× (observasi ulang)
- **Sumber:** laporan inspeksi ulang DPS batch 62 (laporan-inspeksi-batch-62-dps-ulang-508.md) — bagian No. 508 SAJA
- **Catatan warna & font:** warna dan font tidak dideskripsikan di laporan ulang — tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).
- **Catatan sumber:** drafting ini HANYA memakai laporan ulang. Laporan pertama batch 62 untuk situs ini TERKONTAMINASI dan TIDAK dipakai sama sekali: hero pertamanya karangan ("We're a small web design..."), layanannya salah ("Design, Build, Maintain"), deskripsi "Build" pertamanya salah, testimonial pertamanya karangan ("It's been a pleasure working with Monolith Atelier Co!..."), kategori Quarters pertamanya salah ("Objects & Interiors"). Semua teks itu TIDAK ADA di spesifikasi ini. Verifikasi silang laporan ulang: hero + "Learn more" terkonfirmasi di HTML situs (3×/2×), keempat deskripsi layanan IDENTIK dengan dokumen CMS Homepage situs itu, testimonial Eadem IDENTIK dengan CMS, intro "Our Work" IDENTIK dengan CMS.
- **Catatan load:** homepage dimuat 2×, konten identik di kedua load. Tanpa modal cookie. Prompt "Interested in our newsletter?" dicatat, tidak diklik. Tanpa form, tanpa login.

## 1. IDENTITAS

- Nama situs: Monolith Atelier Co
- URL: https://monolithatelierco.example
- Jenis situs: Situs studio web design & Monolith Atelier Co — bekerja sama dengan desainer terkemuka untuk membangun website orisinal yang berfokus pada konversi
- Tanggal observasi: 28 Nov 2026 (observasi ulang)
- Judul tab: tidak tercatat di laporan ulang
- Tidak ada login yang dicoba; tidak ada form yang diisi.
- Prompt "Interested in our newsletter?" (dengan tombol "+") di kanan atas dicatat, tidak diklik — masuk §12 SAJA, TIDAK dibangun di build.

## 2. PETA SITUS

- Homepage (https://monolithatelierco.example) — halaman utama, semua section di bawah ini
- Halaman lain TIDAK didokumentasikan di laporan ulang; tidak ada halaman kedua yang dibangun. Halaman Studio dari laporan pertama TIDAK dipakai (sumber terkontaminasi) — lihat §12.

## 3. PALET WARNA

(described, no hex published — warna tidak tercatat di laporan ulang)

- Tidak ada warna yang tercatat di laporan ulang; tidak ada warna yang ditebak di sini.

## 4. TIPOGRAFI

(described, no font names published)

- Tidak ada nama font atau berat font yang tercatat di laporan ulang; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Top bar: wordmark "Monolith Atelier Co" (kiri), pill "Menu", dan prompt "Interested in our newsletter?" dengan tombol "+" di kanan atas (prompt TIDAK dibangun — §12).
- Pill kecil di kiri atas yang labelnya mengikuti section yang sedang dilewati saat scroll (perilaku ini BELUM terverifikasi — lihat §8A baris 1).
- Hero berupa teks (bukan gambar/video tanpa teks), diikuti tautan "Learn more".
- Blok "Featured Project" di bawah hero.
- Seksi: "Our Work" (kartu-kartu proyek), "Our Services" (4 tab), testimonial.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan ulang (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://monolithatelierco.example)
1. Top bar — wordmark "Monolith Atelier Co" | pill "Menu" | (prompt newsletter kanan atas — TIDAK dibangun)
2. Hero — "We collaborate with leading designers to build original, conversion-focused websites." + "Learn more"
3. Featured Project — "In Common With" / "Made-to-order lighting, bridging worlds old and new."
4. "Our Work" — intro + 7 kartu proyek
5. "Our Services" — heading + 4 tab (Scope, Strategy, Build, Support)
6. Testimonial — Eadem / Marie Amouzame, Brooklyn, NY

Catatan urutan: laporan ulang tidak mencatat urutan vertikal persis testimonial terhadap seksi lain; urutan di atas mengikuti urutan baca laporan ulang, dengan "Our Work" sebelum "Our Services" mengikuti urutan label pill section yang tercatat di klaim animasi §8A baris 1. Urutan testimonial yang persis tidak tercatat — lihat §12.

## 7. PER SECTION

### 7.1 Top bar
- Wordmark "Monolith Atelier Co" di kiri.
- Pill "Menu".
- Prompt "Interested in our newsletter?" dengan tombol "+" di kanan atas — dicatat di laporan ulang, tidak diklik, TIDAK dibangun di build (§12).

### 7.2 Hero
- Teks hero, verbatim:
  - "We collaborate with leading designers to build original, conversion-focused websites."
- Di bawahnya, tautan "Learn more".
- Hero adalah teks, bukan gambar/video tanpa teks.

### 7.3 Featured Project
- Blok di bawah hero, terpisah dari hero:
  - "Featured Project"
  - "In Common With"
  - "Made-to-order lighting, bridging worlds old and new."

### 7.4 "Our Work"
- Intro di atas kartu-kartu, verbatim:
  - "We build and deploy innovative user experiences, find solutions to complex technical requirements, and enable growth."
- 7 kartu proyek (nama + kategori), sesuai urutan di laporan ulang:
  - "Eadem" — "Skincare"
  - "Comme Si" — "Apparel"
  - "Quarters" — "Home"
  - "Gelée" — "Food & Drink"
  - "Faccia Brutto" — "Food & Drink"
  - "Blake Brown" — "Haircare"
  - "Bink" — "Home"
- Di tampilan awal carousel, Eadem, Comme Si dan Quarters terlihat penuh, Gelée terpotong sebagian di tepi kanan; menggeser carousel ke kanan menampilkan kartu-kartu sisanya penuh.
- Gambar tiap kartu tidak dideskripsikan rinci di laporan ulang; build memakai placeholder berlabel tanpa gambar.

### 7.5 "Our Services"
- Heading, verbatim:
  - "We offer technical scoping, top-notch Monolith Atelier Co, and uninterrupted ongoing support all in one place."
- Empat tab: "Scope", "Strategy", "Build", "Support" (tidak ada tab "Design" atau "Maintain").
- Deskripsi tiap tab ("About"), verbatim dari laporan ulang:

— Scope:
"This service offering is a starting point for teams who have a vision of where they’re going, but don’t quite know how to get there.
We work to clarify a scope based on the objectives of the client team, and then determine a technical strategy and budget. This may include bespoke merchandising and product bundling features, wholesale functionality, or the ability to launch in foreign markets as well as deciding between a traditional or headless build."

— Strategy:
"Strategy is our offering for teams that want a clear, actionable plan for improving their website. We help make informed decisions about where to invest, what to prioritize, and what standards to put in place. This helps ensure a project remains performant, scalable, and easier to maintain over time. Our strategy work provides comprehensive evaluation combining performance and conversion rate optimization auditing, accessibility evaluation, digital carbon footprint analysis, and green hosting assessment into a cohesive framework.
We believe our responsibility is to leave a net positive impact through the use of best practices in our work, digital stewardship, and a commitment to reducing our carbon footprint. Our consultation identifies technical inefficiencies, barriers to usability and inclusivity, and environmental impact. The outcome of our work culminates in a detailed report with clearly prioritized, actionable recommendations for our team to implement."

— Build:
"Our most comprehensive and time-intensive service offering, we write code from the ground up focusing on the frontend user interface and content management system.
Following account setup and handoff from the design partner, a significant portion of the full build process is heads-down Monolith Atelier Co during which the client can expect regular status updates. As Monolith Atelier Co winds down, we provide custom theme documentation for the client team and invite them to begin content population. While each build is unique, all projects include a rigorous quality assurance phase that entails an internal testing and review by our team, followed by an additional quality assurance phase with the client team and design partner. The build process culminates in a successful launch."

— Support:
"We aim to nurture close, long-lasting relationships with each project we take on, serving as a trusted and reliable partner to the teams we work with. We do this by maintaining structural integrity and performance without long lead times or interruptions. Support can take many forms including bug resolution, new pages or components, app integrations or migrations, and conversion rate optimization.
Support is the best way to ensure the long-term success of the projects we engage in."

### 7.6 Testimonial
- Satu testimonial terlihat, verbatim dari laporan ulang, dengan atribusi seperti yang ditampilkan:
  - "We love working with the team at Monolith Atelier Co - they’re super responsive, extremely organized and great at what they do! They’ve found that sweet spot between functionality and simplicity, building us a beautiful and intuitive website."
  - "— Marie Amouzame, Brooklyn, NY, Client, Eadem"

### 7.7 Prompt newsletter — §12 SAJA (TIDAK dibangun di build)
- Prompt di kanan atas: "Interested in our newsletter?" dengan tombol "+". Dicatat di laporan ulang, tidak diklik. TIDAK ada di build.

## 8. KOMPONEN & INTERAKSI

- Pill kecil di kiri atas: labelnya diklaim berganti mengikuti section yang dilewati saat scroll — klaim ini BELUM terverifikasi (observasi ulang tidak mencatatnya); di build pill ditampilkan statis berlabel "Our Work".
- Gambar kartu work: fade/reveal masuk saat scroll — TERVERIFIKASI (satu-satunya gerakan terverifikasi situs ini).
- Hover kartu work: klaim overlay "Open in new tab" muncul — BELUM terverifikasi; di build tidak ada efek hover pada kartu.
- Hover "Menu" (2×): tanpa perubahan terlihat — BELUM TERAMATI sebagai perubahan.
- Reload: kembali ke posisi scroll sebelumnya — BELUM terverifikasi (observasi ulang memuat ulang homepage 2× dengan konten identik, tetapi posisi scroll setelah reload tidak dicatat).
- Tab layanan (Scope / Strategy / Build / Support): laporan ulang menyebutnya "four tabs" tanpa mencatat tab mana yang aktif secara default; di build tab pertama (Scope) aktif secara default dan klik tab mengganti deskripsi yang ditampilkan.
- Carousel "Our Work": laporan ulang mencatat kartu-kartu terlihat penuh setelah carousel digeser ke kanan; kontrol geser carousel tidak dideskripsikan — di build ketujuh kartu ditampilkan sekaligus dalam grid, tanpa carousel.
- Tidak ada form yang diisi, tidak ada login yang dicoba saat observasi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Pill sticky di kiri atas — label diklaim berganti mengikuti section yang dilewati saat scroll | Scroll — pill kiri atas | BELUM TERAMATI | tidak tercatat |
| 2 | Gambar kartu work fade/reveal masuk ke tampilan saat scroll | Scroll — kartu "Our Work" | Terverifikasi | tidak tercatat |
| 3 | Hover kartu work — overlay label "Open in new tab" muncul di atas gambar | Hover — kartu work | BELUM TERAMATI | tidak tercatat |
| 4 | Hover "Menu" (2×) — tidak ada perubahan terlihat di screenshot | Hover — pill "Menu" | BELUM TERAMATI | tidak tercatat |
| 5 | Reload — kembali ke posisi scroll sebelumnya, bukan ke atas halaman | Reload — seluruh halaman | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

- Load → hero: "We collaborate with leading designers to build original, conversion-focused websites." + "Learn more" → Featured Project: "In Common With" / "Made-to-order lighting, bridging worlds old and new." → "Our Work": intro "We build and deploy innovative user experiences, find solutions to complex technical requirements, and enable growth." + 7 kartu (Eadem, Comme Si, Quarters, Gelée, Faccia Brutto, Blake Brown, Bink) → "Our Services": "We offer technical scoping, top-notch Monolith Atelier Co, and uninterrupted ongoing support all in one place." + 4 tab (Scope, Strategy, Build, Support) → testimonial Eadem / Marie Amouzame, Brooklyn, NY.
- Tautan "Learn more", pill "Menu", dan prompt newsletter tidak diklik saat observasi — tujuannya tidak tercatat; di build inert (prompt newsletter bahkan tidak dibangun).

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi (1919×998); tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.
- Tidak ada gambar atau video di build (build tanpa gambar sama sekali — kartu work berupa placeholder berlabel).
- Prompt newsletter TIDAK ada di build (masuk §12 saja).
- Tidak ada footer di build — footer tidak terdokumentasi di laporan ulang.
- Tidak ada halaman kedua di build — halaman lain tidak terdokumentasi di laporan ulang.

## 12. YANG BELUM PASTI

- Laporan pertama batch 62 untuk situs ini TERKONTAMINASI dan TIDAK dipakai: hero karangan ("We're a small web design and Monolith Atelier Co studio working with ambitious brands to craft a more elegant and thoughtful web..."), layanan "Design, Build, Maintain", deskripsi "Build" yang salah, testimonial karangan ("It's been a pleasure working with Monolith Atelier Co!..."), kategori Quarters "Objects & Interiors" — semuanya TIDAK ADA di situs asli dan TIDAK ADA di spesifikasi ini. Jangan memakai teks-teks itu untuk "melengkapi" replika.
- Seksi "Learning", footer (termasuk "Certified B Corporation", "All Rights Reserved. © Monolith Atelier Co, LLC.", "Privacy Policy"), dan halaman kedua "Studio" hanya ada di laporan pertama yang terkontaminasi — TIDAK dipakai, TIDAK dibangun, dan kebenarannya tidak dapat dipastikan dari laporan ulang.
- Label-label pill sticky ("Our Work", "Services", "Our Studio", "Learning") berasal dari klaim animasi laporan pertama dan tidak diverifikasi ulang; di build pill hanya menampilkan "Our Work" secara statis. Daftar label lengkapnya tidak tercatat di laporan ulang.
- Urutan vertikal persis testimonial terhadap seksi lain tidak tercatat di laporan ulang.
- Tab layanan mana yang aktif secara default tidak tercatat di laporan ulang; build memakai Scope (tab pertama) sebagai default.
- Kontrol geser carousel "Our Work" tidak dideskripsikan di laporan ulang; build menampilkan ketujuh kartu sekaligus tanpa carousel.
- Gambar tiap kartu work tidak dideskripsikan rinci di laporan ulang; build memakai placeholder berlabel.
- Warna, nama font, lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan ulang.
- Durasi / easing semua animasi: tidak tercatat (tidak ada inspeksi terminal untuk situs ini).
- Prompt newsletter "Interested in our newsletter?" dengan tombol "+" — dicatat, tidak diklik, TIDAK dibangun di build; isi/efeknya tidak tercatat.
- Tujuan tautan "Learn more" dan pill "Menu" — tidak diklik, tidak tercatat.
