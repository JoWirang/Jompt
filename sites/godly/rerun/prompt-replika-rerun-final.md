# Prompt Replika Final — KinetixOps House

- **URL:** https://kinetixopshouse.example (tidak ada redirect)
- **JENIS SITUS:** Company profile / landing page (SaaS DevTools / Data AI — homepage panjang + halaman Pricing)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Ringkasan audit / observasi

KinetixOps House (kinetixopshouse.example) adalah landing page DevTools/Data AI dengan dua halaman yang ditiru: homepage panjang berlatar putih dengan teks hitam dan halaman Pricing. Hero menampilkan eyebrow "THE MULTIMODAL DATA STACK", heading "The data layer for physical AI" (dengan "data layer" digarisbawahi garis gaya gambar tangan), dan area visual hero besar yang kosong putih di load pertama lalu ter-render di reload (lengan robot putih memegang pita warna pelangi, label "robot", "object", "camera", "human", "table"). Seksi SDK menampilkan lima kartu (Log, Store, Visualize, Transform, Train) dan strip kontribusi GitHub dengan judul commit yang terpotong persis seperti di laporan ("Switch default comp...", "Faster and better loc...", dst.) plus "18,900+ GitHub stars". Beberapa body terpotong di tampilan live ("One data model. Every modality.", "Query the world. Train on it.", "KinetixOps House Hub...") dan ditulis hanya sampai titik terpotong, tidak dilengkapi. Tidak ada animasi yang terverifikasi bergerak. Tidak ada banner cookie. Tidak ada harga di homepage; halaman Pricing hanya menampilkan SDK "Free" dan Hub "Contact us" tanpa harga numerik Hub. Jawaban "Common questions" terpotong — hanya judul dan awal jawaban "HOW IS HUB PRICED?" yang tercatat. Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.

## Peta situs

- **Banyak halaman.** Halaman yang ditiru: homepage (https://kinetixopshouse.example) + halaman Pricing (https://kinetixopshouse.example dicapai lewat link "Pricing" di footer kolom Product).
- Halaman lain yang disebut di nav/footer tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): Product (dropdown), Examples, Docs (dropdown), Careers, Blog, Overview, KinetixOps House SDK, KinetixOps House Hub, Changelog, Web viewer, Documentation, Getting started, API reference, RSS feed, About, Media kit, Contact us, Privacy policy, Terms of service, Brand, Contact.
- Tidak ada halaman di balik login yang dibuka; tidak ada tombol login di header.

## Spesifikasi lengkap

### 1. IDENTITAS

- **Nama situs:** KinetixOps House
- **URL:** https://kinetixopshouse.example
- **JENIS SITUS:** Company profile / landing page (SaaS DevTools / Data AI)
- **Tanggal observasi:** Kamis 26 Nov 2026

### 2. PETA SITUS

- **Banyak halaman.** Halaman yang ditiru: homepage (https://kinetixopshouse.example) + halaman Pricing (https://kinetixopshouse.example dicapai lewat link "Pricing" di footer kolom Product).
- Halaman lain yang disebut di nav/footer tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): Product (dropdown), Examples, Docs (dropdown), Careers, Blog, Overview, KinetixOps House SDK, KinetixOps House Hub, Changelog, Web viewer, Documentation, Getting started, API reference, RSS feed, About, Media kit, Contact us, Privacy policy, Terms of service, Brand, Contact.
- Tidak ada halaman di balik login yang dibuka; tidak ada tombol login di header.

### 3. PALET WARNA

Warna dideskripsikan dengan kata-kata saja, tanpa kode hex (described, no hex published):

- Latar utama homepage: putih polos.
- Teks utama: hitam.
- Teks sekunder: abu sedang.
- Tombol utama: hitam dengan label putih kapital ber-spasi huruf; tombol sekunder: outline (teks hitam).
- Panel kode/viewer: putih dan abu pucat.
- Visual hero: lengan robot putih dengan pita/stream warna pelangi (merah, oranye, kuning, hijau, biru, ungu).
- Halaman Pricing: latar dan teks mengikuti skema yang sama seperti homepage (latar putih, teks hitam) — detail per elemen ada di §7.

### 4. TIPOGRAFI

Nama font tidak dicatat (tidak ada nama font yang dipublikasikan). Yang teramati:

- Heading: huruf biasa besar (sans, berbobot rata).
- Body copy: huruf biasa lebih kecil (sans, regular).
- Label tombol: huruf kapital dengan spasi huruf.
- Kode: huruf gaya kode (monospace) di panel kode.
- Berat font yang teramati: heading berbobot rata (tidak tipis, tidak extra-bold), body regular.

### 5. LAYOUT UMUM

- Homepage satu halaman panjang, scroll vertikal, lebar desktop (viewport observasi 1919 × 998).
- Header di atas dengan logo kiri, menu tengah, ikon sosial + kotak pencarian kanan.
- Hero: eyebrow kecil, heading besar, subtext, dua tombol, lalu area visual hero besar di bawah tombol.
- Seksi-seksi berurutan dari atas ke bawah (lihat §6); seksi SDK menampilkan lima kartu; seksi Hub menampilkan tiga baris fitur.
- Footer putih dengan kolom-kolom link, tagline, ikon sosial, dan blok "Investors" / "Backed by".
- Halaman Pricing: label pill, heading, subtext, dua kartu plan berdampingan (SDK Free, Hub Contact us), seksi "Common questions" (judul pertanyaan saja), link "TALK TO SALES" dan "READ THE DOCS".

### 6. URUTAN SECTION PER HALAMAN

#### Homepage (https://kinetixopshouse.example)

1. Header/nav (logo "KinetixOps House", Product, Examples, Docs, Careers, Blog; ikon GitHub, Discord, X, LinkedIn; kotak "Search documentation" "/")
2. Hero (eyebrow "THE MULTIMODAL DATA STACK", heading "The data layer for physical AI", subtext, tombol "START BUILDING" dan "LEARN MORE", area visual hero)
3. Baris logo ("Trusted by world-class robotics and physical AI teams" — Sony AI, NEURA Robotics, AeiROBOT, 1X, Universal Robots, Pollen Robotics, Field AI, Intrinsic)
4. "One data model. Every modality." (body + snippet kode "LOGGING" + panel viewer)
5. "Query the world. Train on it." (body + tiga baris fitur + jendela kode)
6. "Open source SDK. A single toolchain to build your data loop." (H2 "A single toolchain to build your data loop.", body, lima kartu, strip "Recent contributions", link EXPLORE THE SDK / READ THE DOCS / VIEW ON GITHUB + "18,900+ GitHub stars")
7. "KinetixOps House Hub. Built for teams shipping physical AI." (H2 "The missing layer between your data and your models.", body, tiga baris fitur)
8. "Why teams choose KinetixOps House" / "Built for the teams shipping physical AI." (empat kartu kutipan + link "Read our customer stories")
9. Community ("Join the community." — kartu GitHub, Discord, X / Twitter, LinkedIn, YouTube)
10. CTA final ("Start building with KinetixOps House." — tombol "INSTALL THE SDK" dan "TALK TO SALES")
11. Footer

#### Halaman Pricing (https://kinetixopshouse.example)

1. Header/nav (sama dengan homepage)
2. Label pill "Pricing", H1 "Free to start. Priced to scale with you.", subtext (2 paragraf)
3. Kartu "Open source — SDK" (Free) dan kartu "Commercial — Hub" (Contact us)
4. "Common questions" (5 judul pertanyaan, jawaban terpotong)
5. Link "TALK TO SALES" dan "READ THE DOCS"
6. Footer (tidak dicatat ulang di laporan; diasumsikan sama dengan footer homepage)

### 7. PER SECTION

#### Homepage — Header/nav

- Logo: "KinetixOps House" (huruf kecil).
- Menu: "Product" (dropdown), "Examples", "Docs" (dropdown), "Careers", "Blog".
- Kanan: ikon GitHub, Discord, X dan LinkedIn, dan kotak "Search documentation" yang menampilkan "/".
- Isi dropdown "Product" dan "Docs": BELUM TERAMATI (tidak dibuka).

#### Homepage — Hero

- Eyebrow: "THE MULTIMODAL DATA STACK".
- H1: "The data layer for physical AI" (dengan "data layer" digarisbawahi garis gaya gambar tangan).
- Subtext, verbatim: "KinetixOps House is the open source data stack for building robots and other physical AI — from sensor streams to trained models."
- Tombol: hitam "START BUILDING" dan outline "LEARN MORE".
- Area visual hero di bawah tombol: di load pertama kosong putih; di reload menampilkan lengan robot putih besar memegang pita/stream warna pelangi, dengan label kecil yang terlihat di dalamnya termasuk "robot", "object", "camera", "human" dan "table".

#### Homepage — Baris logo

- Teks: "Trusted by world-class robotics and physical AI teams".
- Logo yang terlihat: Sony AI, NEURA Robotics, AeiROBOT, 1X, Universal Robots, Pollen Robotics, Field AI, Intrinsic (dan logo selanjutnya di tepi kanan, sebagian terpotong).

#### Homepage — "One data model. Every modality."

- Heading: "One data model. Every modality."
- Body, verbatim sejauh terbaca: "Sensors don't speak the same language. KinetixOps House gives every stream — images, point clouds, meshes, tensors, plots, text — one common representation..." [terpotong di tampilan live di titik itu — JANGAN dilengkapi].
- Snippet kode berjudul "LOGGING" dengan tab "Python", "Rust", "C++", berisi:
  - `rr.init("rerun_example_minimal")`
  - `rr.log("world/points", rr.Points3D(positions))`
  - `rr.log("world/camera/image", rr.Image(image))`
- Panel viewer yang dirender di samping snippet kode.

#### Homepage — "Query the world. Train on it."

- Heading: "Query the world. Train on it."
- Body, verbatim sejauh terbaca: "Stop writing one-off exporters. Query your data in place — in seconds, not hours — and stream exactly the mix you need straight to your GPUs..." [terpotong di tampilan live di titik itu — JANGAN dilengkapi].
- Baris fitur: "Query with SQL or dataframes", "Stream datasets to your GPUs", "Train on streaming data" (dengan jendela kode yang dimulai "import KinetixOps House as rr" / "rr.init("rerun_example_...")").

#### Homepage — "Open source SDK. A single toolchain to build your data loop."

- Heading seksi: "Open source SDK. A single toolchain to build your data loop."
- H2: "A single toolchain to build your data loop."
- Body, verbatim: "Build your own data loop with a free and open source toolchain."
- Lima kartu:
  - "Log — Ingest everything, in real time."
  - "Store — Store it in a single file."
  - "Visualize — Inspect and debug with an interactive viewer."
  - "Transform — Clean, align, and structure your data."
  - "Train — Feed curated datasets straight to your GPUs."
- Strip kontribusi GitHub: "Recent contributions" dengan avatar dan nama termasuk "emilk", "Wumpf", "grtlr", "jleibs", "teh-cmc", dan judul commit yang ditampilkan terpotong persis seperti:
  - "Switch default comp..."
  - "Faster and better loc..."
  - "Update the web viewe..."
  - "Use proper types for..."
  - "Remove unnecessar..."
  - "More fixes"
  - "Support image data i..."
- Link: "EXPLORE THE SDK", "READ THE DOCS", "VIEW ON GITHUB" dengan "18,900+ GitHub stars".

#### Homepage — "KinetixOps House Hub. Built for teams shipping physical AI."

- Heading seksi: "KinetixOps House Hub. Built for teams shipping physical AI."
- H2: "The missing layer between your data and your models."
- Body, verbatim sejauh terbaca: "Hub brings the KinetixOps House data model to your team — a shared catalog, fast queries, and dataset mixes streamed straight to your GPUs — without the custom export pipelines." [terpotong di tampilan live di titik itu — JANGAN dilengkapi].
- Baris fitur: "One catalog for all your data", "Run queries anywhere", "Dataset mixes, streamed to GPUs".

#### Homepage — "Why teams choose KinetixOps House" / "Built for the teams shipping physical AI."

- Heading seksi: "Why teams choose KinetixOps House".
- H2: "Built for the teams shipping physical AI."
- Empat kartu kutipan:
  - "KinetixOps House is the missing piece in our stack." (Benjamin B., 1X, Head of Data)
  - "KinetixOps House lets us move faster, with far fewer tools to maintain." (David A., NEURA Robotics, ML Engineer)
  - "We replaced several internal tools with KinetixOps House." (Andreas B., Universal Robots, Senior Software Engineer)
  - "KinetixOps House is our window into the robot's mind." (James K., Pollen Robotics, CTO)
- Link: "Read our customer stories".

#### Homepage — Community

- Heading: "Join the community."
- Kartu: "GitHub", "Discord", "X / Twitter", "LinkedIn", "YouTube" (berjudul "Follow us on GitHub / Discord / ...").
- Tidak ada angka anggota yang diklaim di teks live ("10k+ members" TIDAK diklaim — jangan ditulis).

#### Homepage — CTA final

- Heading: "Start building with KinetixOps House."
- Tombol: "INSTALL THE SDK" dan "TALK TO SALES".

#### Homepage — Footer

- Logo "KinetixOps House" dan tagline: "The data layer for physical AI. From collection to training."
- Ikon sosial: GitHub, Discord, X, LinkedIn, YouTube.
- "Subscribe to Release notes" ("Subscribe to our release notes to hear about new features as soon as they drop.") dengan link "Subscribe" (tidak ada form yang diisi).
- Kolom "Product": Overview, KinetixOps House SDK, KinetixOps House Hub, Pricing, Changelog, Web viewer.
- Kolom "Resources": Documentation, Getting started, Examples, API reference, Blog, RSS feed.
- Kolom "Community": GitHub, Discord, X / Twitter, LinkedIn, YouTube.
- Kolom "Company": About, Careers, Media kit, Contact us, Privacy policy, Terms of service.
- "Investors" / "Backed by": Costanoa Ventures, Point Nine, Seedcamp, Sunflower.
- "© 2026 KinetixOps House Technologies AB. All rights reserved."; "Privacy", "Terms", "Brand", "Contact".

#### Halaman Pricing — Header

- Label pill: "Pricing".
- H1: "Free to start. Priced to scale with you."
- Subtext, verbatim: "The KinetixOps House SDK is open source forever. Add Hub when you outgrow files on disk and need the data infrastructure run for you." dan "Hub replaces the export pipelines, custom dataloaders, and idle-GPU time you pay for today."

#### Halaman Pricing — Kartu "Open source — SDK"

- Label: "Open source — SDK".
- Deskripsi, verbatim: "The full open-source toolchain on your own machine: log, query, transform, visualize, train, and add layers, all on one data model and a local catalog. Free forever."
- Harga: "Free".
- Lisensi: "Apache-2.0 / MIT".
- Tombol: "INSTALL THE SDK".
- Daftar isi:
  - "pip install rerun-sdk"
  - "Python, Rust, and C++ APIs"
  - "Interactive viewer (desktop + web)"
  - "SQL and dataframe queries"
  - "Declarative visualization framework"
  - "PyTorch dataloader"
  - "Layers and a local catalog"
  - "Columnar .rrd file format"
  - "Community support on Discord and GitHub"

#### Halaman Pricing — Kartu "Commercial — Hub"

- Label: "Commercial — Hub".
- Deskripsi, verbatim: "Everything in the SDK, run for you at scale in the cloud. The same APIs and workflows, now backed by a managed catalog over your own object storage."
- Harga: "Contact us" (tidak ada harga numerik yang dipublikasikan untuk Hub — jangan invent).
- Catatan: "Single-tenant, in your region".
- Tombol: "BOOK A MEETING".
- Daftar isi:
  - "Everything in the SDK"
  - "A persistent, managed catalog"
  - "Byte-range indexing across your object stores"
  - "Dataset mixes streamed to your GPUs from object storage"
  - "Link sharing across your team"
  - "Auth and SSO"
  - "Single-tenant isolation, in the region you choose"
  - "Your data in your own S3-compatible buckets"
  - "Support from a shared Slack channel to a dedicated forward-deployed engineer"

#### Halaman Pricing — "Common questions"

- Judul pertanyaan (jawaban terpotong di tampilan live, tidak dilengkapi):
  - "IS THE SDK REALLY FREE?"
  - "HOW IS HUB PRICED?" (jawaban dimulai "Hub is priced per-deployment based on team size and data scale. We work with each team on a contract..." [terpotong di tampilan live di titik itu — JANGAN dilengkapi])
  - "CAN I SELF-HOST HUB?"
  - "DO YOU OFFER ACADEMIC OR RESEARCH DISCOUNTS?"
  - "WHAT'S THE DIFFERENCE BETWEEN SDK AND HUB?"
- Link: "TALK TO SALES" dan "READ THE DOCS".

### 8. KOMPONEN & INTERAKSI

- Area visual hero kosong putih di load pertama, ter-render (lengan robot putih + pita pelangi) di reload — perbedaan loading, bukan kontradiksi konten.
- Tidak ada gerakan yang terverifikasi jelas bergerak — tidak ada animasi scroll atau hover yang diklaim.
- Kotak "Search documentation" ("/") di header: efek kliknya BELUM TERAMATI.
- Dropdown "Product" dan "Docs": isinya BELUM TERAMATI (tidak dibuka).
- Tab kode "Python" / "Rust" / "C++" (snippet "LOGGING"): efek kliknya BELUM TERAMATI.
- Semua jawaban "Common questions" terpotong di tampilan live — hanya judul pertanyaan dan awal jawaban "HOW IS HUB PRICED?" yang tercatat.
- Tombol "START BUILDING", "LEARN MORE", "INSTALL THE SDK", "TALK TO SALES", "BOOK A MEETING", link "EXPLORE THE SDK", "READ THE DOCS", "VIEW ON GITHUB", "Read our customer stories", kartu komunitas, link "Subscribe", dan semua link footer: efek kliknya BELUM TERAMATI.
- Klik link "Pricing" (footer kolom Product) membuka halaman Pricing (teramati).
- Tidak ada form, keranjang, atau checkout di situs ini.
- Tidak ada banner cookie di homepage maupun halaman Pricing di kedua load.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Area visual hero kosong putih di load pertama, ter-render (lengan robot + pita pelangi) di reload | Load — hero | Terverifikasi | tidak tercatat |
| 2 | Klik link "Pricing" → halaman Pricing | Klik — footer kolom Product | Terverifikasi | tidak tercatat |
| 3 | Klik kotak "Search documentation" ("/") | Klik — header | BELUM TERAMATI | tidak tercatat |
| 4 | Klik dropdown "Product" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 5 | Klik nav "Examples" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 6 | Klik dropdown "Docs" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 7 | Klik nav "Careers" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 8 | Klik nav "Blog" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 9 | Klik tombol "START BUILDING" (hero) | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 10 | Klik tombol "LEARN MORE" (hero) | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 11 | Klik tab kode "Python" / "Rust" / "C++" (snippet "LOGGING") | Klik — "One data model. Every modality." | BELUM TERAMATI | tidak tercatat |
| 12 | Klik link "EXPLORE THE SDK" | Klik — seksi SDK | BELUM TERAMATI | tidak tercatat |
| 13 | Klik link "READ THE DOCS" | Klik — seksi SDK | BELUM TERAMATI | tidak tercatat |
| 14 | Klik link "VIEW ON GITHUB" | Klik — seksi SDK | BELUM TERAMATI | tidak tercatat |
| 15 | Klik link "Read our customer stories" | Klik — "Why teams choose KinetixOps House" | BELUM TERAMATI | tidak tercatat |
| 16 | Klik kartu komunitas (GitHub / Discord / X / LinkedIn / YouTube) | Klik — Community | BELUM TERAMATI | tidak tercatat |
| 17 | Klik tombol "INSTALL THE SDK" (CTA final) | Klik — CTA final | BELUM TERAMATI | tidak tercatat |
| 18 | Klik tombol "TALK TO SALES" (CTA final) | Klik — CTA final | BELUM TERAMATI | tidak tercatat |
| 19 | Klik link "Subscribe" (Release notes) | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 20 | Klik link footer (Product / Resources / Community / Company) | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 21 | Klik tombol "INSTALL THE SDK" (kartu SDK, Pricing) | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 22 | Klik tombol "BOOK A MEETING" (kartu Hub, Pricing) | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 23 | Klik pertanyaan "Common questions" | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 24 | Klik link "TALK TO SALES" (Pricing) | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |
| 25 | Klik link "READ THE DOCS" (Pricing) | Klik — halaman Pricing | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2 Terverifikasi, 23 Belum teramati. Semua durasi "tidak tercatat".

### 9. ALUR (jika ada)

- Tidak ada alur form / keranjang / checkout / pencarian di situs ini (kotak "Search documentation" ada di header, tapi alur pencariannya BELUM TERAMATI).

### 10. RESPONSIF

- Observasi hanya di satu ukuran desktop (viewport 1919 × 998).
- Perilaku tablet/mobile: BELUM TERAMATI (tidak terverifikasi).

### 11. YANG TIDAK ADA

- Tidak ada harga plan di homepage; tidak ada harga numerik untuk Hub di halaman Pricing.
- Tidak ada form, keranjang, atau checkout.
- Tidak ada banner cookie / popup.
- Tidak ada video, audio, peta, atau embed.
- Tidak ada mode gelap/terang.
- Tidak ada bahasa lain / multi-bahasa.
- Tidak ada angka anggota komunitas ("10k+ members" tidak diklaim di teks live).

### 12. YANG BELUM PASTI

- Isi dropdown "Product" dan "Docs" (tidak dibuka).
- Efek klik semua tombol dan link (START BUILDING, LEARN MORE, INSTALL THE SDK, TALK TO SALES, BOOK A MEETING, EXPLORE THE SDK, READ THE DOCS, VIEW ON GITHUB, Read our customer stories, kartu komunitas, Subscribe, tab kode, link footer, kotak pencarian).
- Jawaban lengkap "Common questions" (terpotong di tampilan live) — hanya judul dan awal jawaban "HOW IS HUB PRICED?" yang tercatat.
- Body lengkap seksi "One data model. Every modality.", "Query the world. Train on it.", dan "KinetixOps House Hub. Built for teams shipping physical AI." (terpotong di tampilan live).
- Logo baris logo di tepi kanan yang sebagian terpotong (tidak teridentifikasi).
- Footer halaman Pricing: tidak dicatat ulang di laporan; diasumsikan sama dengan footer homepage, belum diverifikasi per elemen.
- Perilaku responsif tablet/mobile.
- Visual hero yang kosong di load pertama adalah kondisi loading sesaat, bukan tampilan akhir.


## Instruksi build

Bangun replika 1:1 dari spesifikasi di atas sebagai satu file HTML mandiri (inline CSS/JS, tanpa aset eksternal, tanpa gambar eksternal). Dua halaman (homepage + Pricing) dalam satu file, ganti view lewat link "Pricing" di footer (nav lain data-dead). Aturan keras:

- SALIN TEKS VERBATIM — jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil atau tanda baca. Teks yang terpotong di laporan ditulis persis sampai titik terpotong, jangan dilengkapi. Judul commit GitHub ditulis terpotong persis seperti di spesifikasi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. JANGAN UBAH ANGKA, HARGA, TANGGAL.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner, newsletter, badge, atau label yang tidak ada di spesifikasi. Jangan menulis "10k+ members" (tidak diklaim di laporan). Jangan invent harga Hub.
- JANGAN UBAH MODEL INTERAKSI: semua tombol yang efek kliknya BELUM TERAMATI dibuat data-dead; jawaban "Common questions" hanya judul (jawaban tidak dikarang); tab kode "Python" / "Rust" / "C++" data-dead.
- JANGAN UBAH ARSITEKTUR HALAMAN. JANGAN PINDAH ELEMEN.
- Warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); jangan mengarang kode hex atau nama font.
- Jangan mengarang durasi animasi — semua "tidak tercatat". Jangan klaim gerakan scroll/hover yang tidak terverifikasi.
- Visual hero (lengan robot + pita pelangi) dan logo baris logo adalah gambar asli yang tidak bisa dipakai ulang: ganti dengan panel placeholder deskriptif (label teks untuk logo; panel visual hero berlabel deskriptif dengan label "robot", "object", "camera", "human", "table"), dan catat sebagai perbedaan di laporan verifikasi.
- Area visual hero yang kosong di load pertama adalah kondisi loading sesaat — di build, tampilkan keadaan ter-render (bukan keadaan kosong).

## Catatan verifikasi

- §8A spek ↔ prompt: identik byte-per-byte, 25 baris (2 Terverifikasi / 23 BELUM TERAMATI); semua durasi "tidak tercatat".
- `node --check` JS inline: lolos.
- Nol kode hex, nol rgba/rgb, nol nama font di semua 4 file (hanya font generik sans-serif / serif / monospace).
- Verbatim spot-check: spek dan build dicek terhadap laporan observasi batch 33.
- Perbedaan yang diketahui (lihat laporan beda): visual hero dan logo baris logo diganti panel placeholder deskriptif karena aset gambar asli tidak tersedia; body yang terpotong ditulis hanya sampai titik terpotong; footer halaman Pricing diasumsikan sama dengan homepage (tidak dicatat ulang di laporan); jawaban "Common questions" hanya judul; angka "10k+ members" tidak ditulis karena tidak diklaim di laporan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

## #164 — KinetixOps House (kinetixopshouse.example)

- **Sumber:** https://kinetixopshouse.example — dicek terminal 27 Nov 2026, homepage 148.096 byte, CSS 7 file, total 95.769 karakter.
- **Font:** JetBrains Mono (variable woff2 `/fonts/JetBrainsMono-var.woff2`); 1 @font-face.
- **Warna token:** token `--color-neutral-*`, `--color-fg`, `--color-purple-300`, `--color-emerald-300`; hex tersering #fff (13×), #000 (6×), #d4d4d4.
- **Elemen utama / inline style:** 5 inline style `transition: none` (elemen hero/nav). Tidak ada tag <form>. H1: `heading-1 md:mx-auto max-w-4xl`.
- **Durasi & easing:**
  - Default transition: `--default-transition-duration: .15s` = 150 ms.
  - Duration classes: 150/200/500/600 ms.
  - `--animate-spin`: spin 1s linear infinite.
  - Keyframes tooltip-in/out, nav-item-in, event-card-in ada; durasi pasangan dari shorthand (angka 24–32 detik tampak dari aturan multi-animasi) tidak terverifikasi → tidak diklaim.
  - Easing: cubic-bezier(.16,1,.3,1) 4×; ease-in 1×, ease-out 1×, linear 1×.
- **Layout & mobile:** container max-w 1160px; grid `sm:grid-cols-2/4`, `lg:grid-cols-4`, `md:grid-cols-2`; breakpoint min-width tidak ditemukan di CSS yang diunduh; class sm: 27×, md: 40×, lg: 14×. Radius 16px. prefers-reduced-motion: 1 aturan.
- **Yang BELUM TERAMATI (dari terminal):** semua durasi animasi §8A (tidak ada baris animasi gerak di §8A situs ini — hanya load render + klik).
