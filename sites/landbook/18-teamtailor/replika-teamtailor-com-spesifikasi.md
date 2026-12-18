# SPESIFIKASI REPLIKA — SignalOps East
# URL: https://signalopseast.example
# JENIS SITUS: SaaS / dashboard (applicant tracking system / platform hiring) — landing page
# Tanggal observasi: 22 Nov 2026 (observasi live, the gallery batch 2)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/landbook-research-2-2026-11-22.md ("## 8. SignalOps East")
# dan ~/workspace/replika-website/landbook-fase-0-batch2-2026-11-22.md ("## 8. SignalOps East").
# the gallery detail: https://signalopseast.example
# (11 saves, Verified Nov 10; Category Landing; styles Pastel Colors, Big Footer,
# Background Image; industries HR, Tech; typography Sans Serif; types SaaS, Software;
# Sections 10, Headlines 4).

---

## 1. IDENTITAS
- Nama situs: SignalOps East
- URL: https://signalopseast.example
- JENIS SITUS: SaaS / dashboard — applicant tracking system / platform hiring — landing page. Bukan toko, bukan blog, bukan portofolio. Dashboard ATS-nya ada di balik login (lihat section 2 dan 12).
- Judul halaman: tidak tercatat verbatim dalam observasi — lihat section 12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Homepage + halaman Product/Features, Customers, Pricing, Resources, About, dan halaman customer-story.
- Halaman utama (ditiru dulu): Homepage — https://signalopseast.example — dan Pricing — https://signalopseast.example
- Header (dari observasi live): "Product" (dropdown, menurut Fase 0), "Customers", "Pricing", "Resources", "About", "Log in", "Book a demo" (tombol hitam) dan "Try for free". Fase 0 mencatat header secara ringkas sebagai: "Product" (dropdown), "Customers"; "Log in"; "Book a demo" — daftar lengkap di atas mengikuti observasi live (research file).
- Footer — kolom dan isinya (dari Fase 0):
  - Product: "Applicant tracking system", "SignalOps East AI", "Employer branding", "Career site", "Onboarding", "Automation", "Features", "Integrations", "Pricing"
  - Resources: "About us", "Content hub", "Help center", "Partnerships", "API documentation"
  - Company: "Careers", "Customers", "Contact", "Book a demo"
  - Plus kolom "Customers" dan tautan "Legal" (isi kolom Customers dan isi tautan Legal tidak tercatat — lihat section 12).
- Halaman customer-story (dari Fase 0): "Lantern Cars", "Glimmerpark", "Actuon", "Rivelle Hotels", "RiverDot", "Hale & Mercer", "Six Grills", "Paysure", "Synthek", "McAllister", "Willow Care", "Commons Living" — dalam carousel scroll menyamping (lihat section 8).
- Halaman yang jadi halaman utama untuk ditiru dulu: Home + Product/Features + Pricing + Customers (menurut Fase 0). Dari keempat itu, HANYA Home dan Pricing yang konten verbatim-nya cukup tercatat dalam observasi untuk dibangun (lihat section 12); halaman Product/Features dan Customers TIDAK dibangun pada pass ini karena isi verbatim-nya tidak tercatat.
- Halaman di balik login: dashboard ATS (tombol "Log in") — TIDAK dibangun; hanya tampilan luarnya yang dicatat. Lihat section 12.
- Sifat konten: STATIS, dengan screenshot produk, logo pelanggan, badge PeerGrid, dan video customer-story (tombol Play di story Glimmerpark). Tanpa audio, tanpa peta, tanpa 3D. MULTI-BAHASA: pemilih bahasa footer "English (US)" dan path URL /en-us/ mengindikasikan locale lain. Tema terang; tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — palet di bawah disalin VERBATIM dari the gallery)
- Palet the gallery (verbatim): #F5F2EE, #5B5048, #3B332C, #9B9992, #564D3E, #5A313A, #7A3859, #652745, #834069, #F3A8D1.
- Pemakaian yang teramati:
  - Latar terang hangat (krem): #F5F2EE — latar halaman/section terang.
  - Teks utama gelap hangat (cokelat/charcoal): #3B332C, #5B5048, #564D3E.
  - Teks sekunder abu hangat: #9B9992.
  - Aksen pink/magenta: #F3A8D1 (pink muda), #834069, #7A3859, #652745, #5A313A (magenta/burgundy gelap) — dipakai pada: highlight kata di testimoni, glow laptop di foto hero, footer pink, dan aksen merek.
  - Tombol "Book a demo": hitam (tombol hitam, menurut observasi live).
- Semua hex di atas adalah palet yang dipublikasikan the gallery / perkiraan visual, BUKAN nilai dari stylesheet situs asli.

## 4. TIPOGRAFI
- the gallery: Sans Serif saja. Tidak ada nama font-family yang dipublikasikan — jangan karang nama font.
- Live (teramati): warm, friendly sans; large headline in mixed case (huruf besar/kecil campuran, bukan kapital semua); small uppercase sans labels; pink/magenta used for highlighted words (kata yang di-highlight berwarna pink/magenta).
- Berat font: tidak tercatat secara spesifik per elemen — tulis "medium (teramati)" bila tidak yakin; jangan menebak berat font. Jangan membuat headline extra-bold.
- Radius sudut: tidak tercatat secara spesifik — jangan mengarang nilai; replika memakai sudut membulat lembut yang konsisten dengan tampilan ramah (dicatat sebagai pendekatan, lihat laporan perbedaan).
- Bayangan: tidak tercatat secara spesifik.
- Garis pemisah: tidak tercatat secara spesifik.

## 5. LAYOUT UMUM
- Landing page terang, satu halaman panjang untuk homepage, dengan hero foto full-bleed.
- Header: satu baris (wordmark kiri, menu tengah, "Log in" + tombol "Book a demo" + "Try for free" kanan). Saat scroll, header menciut menjadi pill mengambang berisi "Menu", logo SignalOps East, dan "Book a demo" pink (terverifikasi live 23 Nov 2026, batch 15).
- Lebar maksimum container, padding sisi, dan jarak antar-section: tidak tercatat secara spesifik — replika memakai container lebar dengan padding sisi yang wajar dan konsisten; dicatat sebagai pendekatan di laporan perbedaan, bukan sebagai fakta observasi.
- Hero: foto full-bleed; headline di kiri bawah, copy di kanan bawah (lihat §7.2).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai observasi live):
1. Header (fixed/tidak tercatat — lihat section 12)
2. Hero — foto full-bleed
3. Logo row (logo pelanggan)
4. Value proposition / fitur — "The right hire can change everything." — kartu "Attract", "Hire", "Retain"
5. Case study — "Stories from our customers." — kartu "Lantern Cars", "Glimmerpark", "Transitly"
6. Stats band — "4.6/5", "3,000+ hires per year", "120+ countries"
7. Testimonial — "SignalOps East gives us the structure, efficiency and candidate experience we need to hire at scale."
8. Security — "Held to the highest security and privacy standards."
9. About us — "We're on a mission to help companies hire the best people."
10. CTA — "Ready to hire better?"
11. Footer (pink) — "For hiring people." big-type + kolom + "© 2025 SignalOps East AB"
- Urutan ini mengikuti the gallery sections (10): Footer, About us, Case study, Features, Features, Stats, Testimonial, Value proposition, Brands, Hero (urutan the gallery dibalik menjadi urutan halaman di atas, sesuai observasi live).
- Halaman Pricing (atas ke bawah, sesuai observasi):
1. Header (sama dengan homepage)
2. "Let us give you a quote." — "Schedule a call to get your custom quote."
3. Kartu "Get a quote" dengan area form (area form tampil blank di observasi)
4. Tombol "Book a demo"
5. "Trusted by 10,000+ companies" dengan logo
6. Footer (sama dengan homepage — tidak terverifikasi terpisah, lihat section 12)

## 7. PER SECTION
### 7.1 Loader
- Tidak ada loader/preloader yang tercatat dalam observasi. Jangan membuat loader. (Tidak ada di situs ini sejauh teramati — lihat section 11.)

### 7.2 Header (satu baris)
- Kiri: wordmark "SignalOps East".
- Menu, berurutan: "Product", "Customers", "Pricing", "Resources", "About". "Product" memiliki dropdown (menurut Fase 0); isi dropdown TIDAK tercatat — lihat section 12.
- Kanan: "Log in", tombol "Book a demo" (hitam), dan "Try for free".
- Tidak ada: kolom pencarian, ikon keranjang, jam live (tidak tercatat).
- Perilaku saat scroll: header menciut menjadi pill mengambang berisi "Menu", logo SignalOps East, dan "Book a demo" pink (terverifikasi live 23 Nov 2026, batch 15).

### 7.3 Hero (foto full-bleed)
- Foto: full-bleed photograph of two people across a table, laptop glowing pink/magenta (foto dua orang di seberang meja, laptop bercahaya pink/magenta). Foto berhak cipta — replika memakai pengganti (gradien/siluet) dan mencatatnya sebagai perbedaan.
- Headline (kiri bawah): "For hiring people."
- Copy (kanan bawah): "SignalOps East is the all-in-one hiring platform that helps you attract, hire and retain the best people — with less effort."
- Tombol: "Book a demo" dan "Try for free".
- TIDAK ADA teks lain di hero sejauh tercatat.

### 7.4 Logo row (Brands)
- Logo pelanggan, berurutan seperti tercatat: "Brightwell Aid", "Grillhouse Co", "Ledgerline", "Northstar Motors", "Softpaw", "Tonewerk", "Maison Lavande", "Oatfield", "Vireon Health".
- Fase 0 mencatat juga nama-nama logo pelanggan ini: "Softpaw", "Redgate FC", "Oatfield", "Wildlands Trust", "Vireon Health", "Vantera", "Grillhouse Co", "Brightwell Aid", "Strider" — "Redgate FC", "Wildlands Trust", "Vantera", dan "Strider" tidak ada di daftar observasi live di atas; keduanya dicatat apa adanya, jangan digabung menjadi satu daftar yang dikarang. Replika memakai daftar observasi live (9 logo) sebagai baris logo utama.
- Beberapa logo image masih "pending" pada first load (lihat section 12).
- Baris logo bergerak terus-menerus (marquee) — terverifikasi live 23 Nov 2026, batch 15; kecepatan persis tidak tercatat.
- Tidak ada label/heading di atas baris logo yang tercatat verbatim.

### 7.5 Value proposition / fitur — "The right hire can change everything."
- Heading: "The right hire can change everything."
- Sub-teks: "Hiring is hard. SignalOps East makes it easy."
- Kartu fitur (3 kartu): "Attract", "Hire", "Retain" — dengan tablet/phone mockups of the product (mockup tablet/telepon dari produk).
- Isi/deskripsi tiap kartu "Attract" / "Hire" / "Retain": TIDAK tercatat verbatim dalam observasi — lihat section 12. Jangan mengarang deskripsi kartu.

### 7.6 Case study — "Stories from our customers."
- Heading: "Stories from our customers."
- Kartu case-study (yang terlihat di observasi live): "Lantern Cars", "Glimmerpark", "Transitly".
- Model interaksi: carousel scroll menyamping (horizontal scroll) — daftar customer-story lengkap (Fase 0): "Lantern Cars", "Glimmerpark", "Actuon", "Rivelle Hotels", "RiverDot", "Hale & Mercer", "Six Grills", "Paysure", "Synthek", "McAllister", "Willow Care", "Commons Living".
- Video customer-story: tombol Play di story Glimmerpark (video tidak diputar saat observasi).
- Isi tiap customer story (kutipan, angka, detail): TIDAK tercatat verbatim — lihat section 12. Jangan mengarang isi story.

### 7.7 Stats band
- Tiga statistik, verbatim:
  - "4.6/5" (rating)
  - "3,000+ hires per year" (as shown in the the gallery section screenshot)
  - "120+ countries"
- Label/konteks tambahan untuk tiap angka (mis. label "rating" di bawah "4.6/5"): tidak tercatat verbatim selain catatan "(rating)" untuk "4.6/5" — jangan menambah label yang tidak tercatat.

### 7.8 Testimonial
- Kutipan, verbatim: "SignalOps East gives us the structure, efficiency and candidate experience we need to hire at scale."
- Highlight: kata "us the structure, efficiency" di-highlight pink/green di tampilan live (dengan kata yang di-highlight pink/green — sesuai catatan tugas; observasi live mencatat highlight pink/green pada frasa tersebut).
- Atribusi, verbatim (seperti tercatat): "Head of Talent, global retailer".
- Nama orang, nama perusahaan, dan foto pemberi testimoni: TIDAK tercatat — lihat section 12.

### 7.9 Security — "Held to the highest security and privacy standards."
- Heading: "Held to the highest security and privacy standards."
- Foto: phone on a desk photograph (foto telepon di atas meja).
- Isi/copy keamanan dan kepatuhan (security/compliance copy): TIDAK tercatat verbatim — lihat section 12. Jangan mengarang daftar sertifikasi/standar.

### 7.10 About us
- Heading/label section: "About us".
- Teks, verbatim: "We're on a mission to help companies hire the best people."
- Isi lain section About us: TIDAK tercatat — lihat section 12.

### 7.11 CTA — "Ready to hire better?"
- Heading: "Ready to hire better?"
- Tombol: "Book a demo" dan "Try for free".
- Teks lain di CTA: TIDAK tercatat.

### 7.12 Footer (pink)
- Latar: pink.
- Big-type (huruf besar): "For hiring people."
- Kolom, berurutan seperti tercatat: "Product", "Customers", "Resources", "Company", "Legal".
- Isi kolom (dari Fase 0): Product — "Applicant tracking system", "SignalOps East AI", "Employer branding", "Career site", "Onboarding", "Automation", "Features", "Integrations", "Pricing"; Resources — "About us", "Content hub", "Help center", "Partnerships", "API documentation"; Company — "Careers", "Customers", "Contact", "Book a demo". Isi kolom "Customers" dan isi tautan "Legal" tidak tercatat — lihat section 12.
- Social icons: ada (ikon sosial), tetapi nama akun / tautan sosial TIDAK tercatat — jangan mengarang tautan sosial.
- Pemilih bahasa (footer): "English (US)".
- Baris copyright, verbatim: "© 2025 SignalOps East AB".

### 7.13 Halaman Pricing — https://signalopseast.example
- TIDAK ADA HARGA PUBLIK. Pricing is quote-only.
- Heading, verbatim: "Let us give you a quote."
- Sub-teks, verbatim: "Schedule a call to get your custom quote."
- Kartu "Get a quote" dengan area form — area form tampil blank di observasi, jadi field form TIDAK dapat dicantumkan. Jangan mengarang field form.
- Tombol: "Book a demo".
- Teks, verbatim: "Trusted by 10,000+ companies" dengan logo (daftar logo di halaman Pricing tidak tercatat — lihat section 12).
- TIDAK ADA: tier harga, angka harga, tabel perbandingan paket, atau harga bulanan/tahunan apa pun. Jangan menambah harga.

## 8. KOMPONEN & INTERAKSI
- Customer-story carousel: SCROLL MENYAMPING (horizontal scroll) — BUKAN carousel yang diklik dengan panah/dot (tidak ada panah/dot yang tercatat). Daftar story lengkap ada di §7.6. Jangan diubah menjadi carousel klik atau grid statis.
- Testimoni: kata "us the structure, efficiency" di-highlight pink/green — highlight WARNA, bukan animasi; jangan membekukan animasi apa pun di sini.
- Device mockups: mockup tablet/telepon produk di kartu "Attract" / "Hire" / "Retain" — tampil sebagai gambar/mockup, bukan produk interaktif.
- Video: tombol Play di story Glimmerpark — video customer-story; tidak diputar saat observasi, jadi perilaku pemutarannya tidak terverifikasi.
- Dropdown "Product" di header: klik membuka panel besar dengan kolom Product / Resources / Company, termasuk "Applicant tracking system", "SignalOps East AI", "Career site", "What's new" dan "Pricing"; Escape menutupnya (terverifikasi live 23 Nov 2026, batch 15).
- Pemilih bahasa footer "English (US)": ada; daftar bahasa lain dan perilakunya tidak tercatat.
- Badge PeerGrid: ada (menurut Fase 0); teks/posisi persis badge tidak tercatat.
- Animasi scroll/hover: marquee logo pelanggan bergerak terus-menerus; header menciut jadi floating pill saat scroll; hover "Book a demo" tanpa perubahan terlihat; tidak ada fade-in/parallax yang tertangkap jelas (terverifikasi live 23 Nov 2026, batch 15 — lihat §8A). Jangan menambah animasi yang tidak terobservasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee logo pelanggan | kontinu | Strip logo pelanggan bergerak terus-menerus; dalam ~4 detik set yang terlihat berubah dari Ledgerline / Oatfield / Wildlands Trust / Strider / Grillhouse Co / Softpaw / Intercontinental / Northstar Motors / Brightwell Aid menjadi Vireon Health / Oatfield / Maison Lavande / Tonewerk / Vantera / Ledgerline / Redgate FC / Northstar Motors; kecepatan persis tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 2 | Header menciut jadi floating pill | scroll | Saat scroll, header menciut menjadi pill mengambang berisi "Menu", logo SignalOps East, dan "Book a demo" pink | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 3 | Dropdown "Product" | klik | Klik "Product" membuka panel dropdown besar dengan kolom Product / Resources / Company, termasuk "Applicant tracking system", "SignalOps East AI", "Career site", "What's new" dan "Pricing"; Escape menutupnya | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 4 | Foto hero statis | kontinu | Foto hero ("Dua orang di seberang meja, satu dengan laptop menyala pink") tidak bergerak dalam sampling | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 5 | Tidak ada preloader | load | Halaman termuat dengan hero sudah ada — heading "For hiring people." dan subline "All you need to make every hire count. Made smarter with AI and better with people."; beberapa gambar logo masih pending di screenshot pertama dan ter-decode sesaat setelahnya; durasi load tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 6 | Hover "Book a demo" tanpa perubahan | hover | Hover "Book a demo" tidak menghasilkan perubahan terlihat di screenshot | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 7 | Customer-story carousel (scroll menyamping) | scroll | Carousel scroll horizontal (bukan carousel klik dengan panah/dot — tidak ada panah/dot yang tercatat); daftar story Lantern Cars, Glimmerpark, Transitly, dst. | tidak tercatat | Terverifikasi (sumber: riset + Fase 0) |
| 8 | Video customer-story (tombol Play di story Glimmerpark) | klik | Tombol Play ada; video tidak diputar saat observasi, perilaku pemutarannya tidak terverifikasi; tombol Play tidak diklik pada observasi 23 Nov (akan memulai video/audio) | tidak tercatat | Terverifikasi (sumber: Fase 0) |
| 9 | Highlight warna testimoni | load | Kata "us the structure, efficiency" di-highlight pink/green — highlight WARNA, bukan animasi | tidak tercatat | Terverifikasi (sumber: riset) |
| 10 | Pemilih bahasa footer "English (US)" | klik | Pemilih bahasa ada; daftar bahasa lain dan perilakunya tidak tercatat | tidak tercatat | Terverifikasi (sumber: riset + Fase 0) |
| 11 | Count-up stats | scroll | Tidak ada counter yang teramati pada observasi 23 Nov; angka stats ("4.6/5", "3,000+ hires per year", "120+ countries") tampil sebagai teks statis sejauh teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah angka stats menghitung naik saat tampil |
| 12 | Reveal section saat scroll (fade-in/parallax) | scroll | Section "The ATS behind great hiring" (Attract / Engage / Hire / Onboard) dan screenshot produk tablet/telepon tampak sudah terbentuk penuh; tidak ada fade-in atau parallax yang tertangkap jelas | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: reveal tiap section saat scroll (fade-in/parallax) dengan sampling lebih rapat |
| 13 | Scramble/glitch teks | load | Tidak ada scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah ada teks scramble/glitch saat load |

- State komponen: loading state — beberapa logo image masih "pending" pada first load. Empty/no-data state, error state, disabled state, filter/sort/search, pagination, "load more", infinite scroll: TIDAK ADA yang tercatat di situs ini — jangan ditambah.
- Angka stats ("4.6/5", "3,000+ hires per year", "120+ countries"): tampil sebagai teks statis sejauh teramati; tidak ada count-up yang tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati. Alur yang ada:
  - Navigasi header: "Product" (dropdown) / "Customers" / "Pricing" / "Resources" / "About" → halaman masing-masing; "Log in" → dashboard ATS (di balik login); "Book a demo" / "Try for free" → alur demo/uji coba (tujuan tautan tidak tercatat verbatim — lihat section 12).
  - Pricing: "Get a quote" → form (area form tampil blank di observasi; field tidak diketahui) dan "Schedule a call to get your custom quote." — alur lengkapnya tidak terverifikasi.
- Tidak ada transaksi yang diselesaikan dan tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran layar observasi: tidak tercatat secara spesifik (observasi live 22 Nov 2026; tidak ada viewport desktop/tablet/mobile yang dicatat). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Replika memakai fallback responsif dasar (menu menyusut, kartu menumpuk di layar sempit) dan mencatatnya sebagai asumsi di laporan perbedaan, bukan sebagai fakta observasi.

## 11. YANG TIDAK ADA
- Tidak ada harga publik di mana pun (pricing quote-only) — jangan tambah harga, tier, atau tabel harga.
- Tidak ada loader/preloader yang tercatat.
- Tidak ada form yang field-nya terverifikasi di homepage (tidak ada form kontak, kotak pencarian, signup newsletter yang tercatat di homepage).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada tombol CTA tambahan di luar "Book a demo" dan "Try for free" yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search yang tercatat; tidak ada peta, penampil 3D, atau embed sosial yang tercatat; tidak ada toggle gelap/terang; tidak ada widget chat atau tombol "back to top" yang tercatat.
- Dashboard ATS di balik login TIDAK ada di replika (hanya tampilan luarnya yang dicatat).

## 12. YANG BELUM PASTI
- Baris logo pelanggan ternyata marquee yang bergerak terus-menerus (terverifikasi live 23 Nov 2026, batch 15) — replika masih menampilkan baris logo statis; perlu diperbaiki (lihat laporan beda).
- Judul halaman (title tag) homepage dan halaman Pricing — tidak tercatat verbatim.
- Isi dropdown "Product" di header — TERVERIFIKASI 23 Nov 2026 (batch 15): panel besar dengan kolom Product / Resources / Company, termasuk "Applicant tracking system", "SignalOps East AI", "Career site", "What's new" dan "Pricing"; Escape menutupnya (lihat §8A).
- Deskripsi tiap kartu fitur "Attract", "Hire", "Retain" — tidak tercatat verbatim; replika menampilkan judul kartu + mockup saja, tanpa deskripsi karangan.
- Isi tiap customer story (kutipan, angka, detail) untuk Lantern Cars, Glimmerpark, Transitly, dan 9 story lainnya — tidak tercatat verbatim; replika menampilkan nama story saja.
- Isi/copy section security ("Held to the highest security and privacy standards.") selain heading dan deskripsi foto — tidak tercatat verbatim.
- Isi section "About us" selain kalimat "We're on a mission to help companies hire the best people." — tidak tercatat.
- Isi kolom footer "Customers" dan isi tautan "Legal" — tidak tercatat.
- Nama akun / tautan ikon sosial di footer — tidak tercatat.
- Daftar bahasa di pemilih bahasa footer selain "English (US)" — tidak tercatat.
- Isi form "Get a quote" di halaman Pricing — area form tampil blank di observasi; field, placeholder, dan tombol submit form TIDAK diketahui; replika menandai area form sebagai belum terverifikasi dan TIDAK mengarang field.
- Daftar logo di "Trusted by 10,000+ companies" (halaman Pricing) — tidak tercatat.
- Tujuan tautan "Book a demo" dan "Try for free" (URL tujuan) — tidak tercatat verbatim.
- Perilaku header saat scroll — TERVERIFIKASI 23 Nov 2026 (batch 15): header menciut menjadi pill mengambang berisi "Menu", logo SignalOps East, dan "Book a demo" pink (lihat §8A). Replika masih memakai header sticky (asumsi) — perlu diperbaiki (lihat laporan beda).
- Teks/posisi persis badge PeerGrid — tidak tercatat (hanya keberadaannya yang dicatat Fase 0).
- Layout tablet/mobile — belum terverifikasi.
- Beberapa logo image masih "pending" pada first load — tampilan akhirnya tidak terverifikasi penuh.
- Halaman di balik login: dashboard ATS (Log in) — isinya tidak bisa direplikasi; hanya tampilan luar yang dicatat.
- Halaman Product/Features dan Customers: TIDAK dibangun pada pass ini karena isi verbatim-nya tidak cukup tercatat; ini batasan, bukan kelalaian — lihat laporan perbedaan.
- Foto berhak cipta: foto hero (dua orang di seberang meja, laptop pink/magenta), foto security (telepon di atas meja), foto customer-story, dan mockup produk tidak bisa disalin mentah — replika memakai pengganti paling mirip (gradien/siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada harga live/stok/feed yang tercatat; angka stats adalah snapshot saat observasi 22 Nov 2026.
