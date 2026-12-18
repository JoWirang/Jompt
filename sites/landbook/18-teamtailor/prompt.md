# SignalOps East

- **URL:** https://signalopseast.example
- **Gallery:** the gallery
- **Type:** SaaS / dashboard (applicant tracking system / platform hiring) — landing page
- **Author:** agot
- **Source:** DPS/prompt-library (18-teamtailor)

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
SignalOps East (https://signalopseast.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Jangan ubah angka, harga, tanggal.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS situs ini: JANGAN TAMBAH HARGA —
  pricing situs ini quote-only, tidak ada harga publik.
- JANGAN UBAH MODEL INTERAKSI. Customer-story aslinya carousel SCROLL MENYAMPING —
  jangan dibuat carousel yang diklik atau grid statis.
- JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini banyak halaman: homepage + Pricing (+ Product/
  Features dan Customers yang belum dibangun karena isinya tidak tercatat). Jangan jadikan
  satu halaman panjang.
- JANGAN PINDAH ELEMEN. Pemilih bahasa "English (US)" aslinya di footer — tetap di footer.
  Kalimat "We're on a mission to help companies hire the best people." aslinya di section
  About us — tetap di sana.
- JANGAN UBAH BERAT FONT. Headline aslinya mixed case, ramah — jangan dibuat extra-bold
  atau kapital semua.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Highlight testimoni adalah warna (pink/green), bukan
  animasi yang dibekukan.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. gunakan mockup atau gambar generated sebagai pengganti foto.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
SignalOps East — https://signalopseast.example — SaaS/dashboard, applicant tracking
system / platform hiring, landing page. Dashboard ATS ada di balik login.

## 2. PETA SITUS
Multi-page. Homepage — https://signalopseast.example — dan Pricing —
https://signalopseast.example — adalah halaman yang dibangun pada pass ini.
Header: "Product" (dropdown), "Customers", "Pricing", "Resources", "About", "Log in",
"Book a demo" (tombol hitam), "Try for free". Footer — Product: "Applicant tracking
system", "SignalOps East AI", "Employer branding", "Career site", "Onboarding", "Automation",
"Features", "Integrations", "Pricing"; Resources: "About us", "Content hub", "Help center",
"Partnerships", "API documentation"; Company: "Careers", "Customers", "Contact", "Book a demo";
plus kolom "Customers" dan tautan "Legal" (isinya tidak tercatat). Customer-story:
"Lantern Cars", "Glimmerpark", "Actuon", "Rivelle Hotels", "RiverDot", "Hale & Mercer",
"Six Grills", "Paysure", "Synthek", "McAllister", "Willow Care", "Commons Living" — dalam
carousel scroll menyamping. Di balik login: dashboard ATS. Konten STATIS (screenshot
produk, logo pelanggan, badge PeerGrid, video customer-story dengan tombol Play di story
Glimmerpark). MULTI-BAHASA: pemilih bahasa footer "English (US)", path /en-us/. Tema terang,
tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — disalin verbatim dari the gallery)
#F5F2EE, #5B5048, #3B332C, #9B9992, #564D3E, #5A313A, #7A3859, #652745, #834069, #F3A8D1.
Latar krem #F5F2EE; teks gelap hangat #3B332C / #5B5048 / #564D3E; teks sekunder abu
hangat #9B9992; aksen pink/magenta #F3A8D1, #834069, #7A3859, #652745, #5A313A
(highlight testimoni, glow laptop hero, footer pink); tombol "Book a demo" hitam.

## 4. TIPOGRAFI
Sans Serif saja (the gallery). Tidak ada nama font yang dipublikasikan — jangan karang
nama font. Live: warm, friendly sans; large headline in mixed case; small uppercase
sans labels; pink/magenta used for highlighted words. Berat font tidak tercatat
spesifik — jangan menebak; jangan membuat headline extra-bold.

## 5. LAYOUT UMUM
Landing page terang, homepage satu halaman panjang dengan hero foto full-bleed.
Header satu baris. Hero: headline kiri bawah, copy kanan bawah. Lebar container,
padding sisi, dan jarak antar-section tidak tercatat spesifik — pakai nilai wajar
yang konsisten dan catat sebagai pendekatan.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header → Hero (foto full-bleed) → Logo row → "The right hire can change everything."
(kartu Attract / Hire / Retain) → "Stories from our customers." (Lantern Cars, Glimmerpark,
Transitly) → Stats band → Testimonial → Security ("Held to the highest security and
privacy standards.") → About us → CTA ("Ready to hire better?") → Footer pink.
Halaman Pricing: Header → "Let us give you a quote." → kartu "Get a quote" (area form)
→ "Book a demo" → "Trusted by 10,000+ companies" → Footer.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark "SignalOps East". Menu: "Product", "Customers", "Pricing", "Resources",
"About" ("Product" punya dropdown — klik membuka panel besar dengan kolom Product / Resources / Company, termasuk "Applicant tracking system", "SignalOps East AI", "Career site", "What's new" dan "Pricing"; Escape menutupnya, terverifikasi live 23 Nov 2026). Kanan: "Log in", tombol
"Book a demo" (hitam), "Try for free". Perilaku saat scroll: header menciut menjadi pill mengambang berisi "Menu", logo SignalOps East, dan "Book a demo" pink (terverifikasi live 23 Nov 2026).

### Hero
Foto full-bleed: two people across a table, laptop glowing pink/magenta. Headline
(kiri bawah): "For hiring people." Copy (kanan bawah): "SignalOps East is the all-in-one
hiring platform that helps you attract, hire and retain the best people — with less effort."
Tombol: "Book a demo" dan "Try for free".

### Logo row
"Brightwell Aid", "Grillhouse Co", "Ledgerline", "Northstar Motors", "Softpaw", "Tonewerk", "Maison Lavande",
"Oatfield", "Vireon Health". (Fase 0 mencatat juga "Redgate FC", "Wildlands Trust", "Vantera", "Strider"
sebagai logo pelanggan — jangan digabung ke daftar ini tanpa verifikasi.)

### Fitur
Heading: "The right hire can change everything." Sub-teks: "Hiring is hard. SignalOps East makes it easy."
Kartu: "Attract", "Hire", "Retain" — dengan tablet/phone mockups of the product.
Deskripsi tiap kartu TIDAK tercatat — jangan dikarang.

### Stories
Heading: "Stories from our customers." Kartu yang terlihat: "Lantern Cars", "Glimmerpark",
"Transitly". Daftar lengkap (scroll menyamping): "Lantern Cars", "Glimmerpark", "Actuon",
"Rivelle Hotels", "RiverDot", "Hale & Mercer", "Six Grills", "Paysure",
"Synthek", "McAllister", "Willow Care", "Commons Living". Tombol Play di story Glimmerpark
(video customer-story). Isi tiap story TIDAK tercatat — jangan dikarang.

### Stats band
"4.6/5" (rating), "3,000+ hires per year", "120+ countries".

### Testimonial
"SignalOps East gives us the structure, efficiency and candidate experience we need to hire at scale."
— "Head of Talent, global retailer". Frasa "us the structure, efficiency" di-highlight
pink/green di tampilan live.

### Security
Heading: "Held to the highest security and privacy standards." Foto: phone on a desk.
Copy keamanan/kepatuhan TIDAK tercatat — jangan dikarang.

### About us
"We're on a mission to help companies hire the best people."

### CTA
Heading: "Ready to hire better?" Tombol: "Book a demo" dan "Try for free".

### Footer (pink)
Big-type: "For hiring people." Kolom: "Product", "Customers", "Resources", "Company",
"Legal". Isi kolom Product/Resources/Company seperti di section 2; isi kolom
"Customers" dan tautan "Legal" tidak tercatat. Social icons ada (tautan tidak tercatat).
Pemilih bahasa footer: "English (US)". Copyright: "© 2025 SignalOps East AB".

### Halaman Pricing
TIDAK ADA HARGA PUBLIK — quote-only. Heading: "Let us give you a quote." Sub-teks:
"Schedule a call to get your custom quote." Kartu "Get a quote" dengan area form —
area form tampil blank di observasi, field TIDAK diketahui; tandai belum terverifikasi,
jangan karang field form. Tombol: "Book a demo". Teks: "Trusted by 10,000+ companies"
dengan logo (daftar logo tidak tercatat).

## 8. KOMPONEN & INTERAKSI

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

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian yang teramati. Navigasi header →
halaman masing-masing; "Log in" → dashboard ATS (di balik login); "Book a demo" /
"Try for free" → alur demo/uji coba (URL tujuan tidak tercatat). Pricing: "Get a quote"
→ form (field tidak diketahui) dan "Schedule a call to get your custom quote."

## 10. RESPONSIF
Ukuran layar observasi tidak tercatat spesifik. Layout tablet/mobile BELUM TERVERIFIKASI —
jangan ditebak dari desktop; fallback responsif dasar adalah asumsi, bukan fakta observasi.

## 11. YANG TIDAK ADA
Tidak ada harga publik di mana pun (quote-only); tidak ada loader yang tercatat;
tidak ada form yang field-nya terverifikasi di homepage; tidak ada popup, modal, atau
banner cookie yang tercatat; tidak ada pagination, "load more", infinite scroll,
filter/sort/search, peta, 3D, embed sosial, toggle gelap/terang, widget chat, atau
tombol "back to top" yang tercatat. Dashboard ATS di balik login TIDAK ada di replika.

## 12. YANG BELUM PASTI
- Baris logo pelanggan ternyata marquee yang bergerak terus-menerus (terverifikasi live 23 Nov 2026, batch 15) — replika masih menampilkan baris logo statis; perlu diperbaiki (lihat laporan beda).
- Judul halaman (title tag) homepage dan Pricing — tidak tercatat.
- Isi dropdown "Product" — TERVERIFIKASI 23 Nov 2026 (batch 15): panel besar dengan kolom Product / Resources / Company, termasuk "Applicant tracking system", "SignalOps East AI", "Career site", "What's new" dan "Pricing"; Escape menutupnya (lihat §8A).
- Deskripsi kartu "Attract" / "Hire" / "Retain" — tidak tercatat.
- Isi tiap customer story — tidak tercatat.
- Copy section security selain heading dan deskripsi foto — tidak tercatat.
- Isi section "About us" selain kalimat misinya — tidak tercatat.
- Isi kolom footer "Customers" dan tautan "Legal" — tidak tercatat.
- Nama akun / tautan ikon sosial footer — tidak tercatat.
- Daftar bahasa pemilih bahasa selain "English (US)" — tidak tercatat.
- Isi form "Get a quote" (Pricing) — area form tampil blank; field tidak diketahui.
- Daftar logo "Trusted by 10,000+ companies" (Pricing) — tidak tercatat.
- Tujuan tautan "Book a demo" dan "Try for free" — tidak tercatat.
- Perilaku header saat scroll — TERVERIFIKASI 23 Nov 2026 (batch 15): header menciut menjadi pill mengambang berisi "Menu", logo SignalOps East, dan "Book a demo" pink (lihat §8A).
- Teks/posisi persis badge PeerGrid — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Halaman Product/Features dan Customers: TIDAK dibangun pada pass ini (isi verbatim
  tidak cukup tercatat) — batasan, bukan selesai.
- Foto berhak cipta: foto hero, foto security, foto customer-story, mockup produk —
  pakai pengganti paling mirip dan catat sebagai perbedaan.
- Angka stats adalah snapshot saat observasi 22 Nov 2026.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Homepage: index.html — satu halaman panjang sesuai urutan section di atas.
- Halaman Pricing: pricing.html — quote-only; area form ditandai belum terverifikasi, JANGAN karang field form.
- Halaman Product/Features dan Customers: JANGAN dibangun sampai isinya terobservasi verbatim.
- Dashboard ATS di balik login: JANGAN dibangun.
- Teknologi: HTML + CSS + JS, self-contained (inline CSS+JS), satu file per halaman.
- Foto berhak cipta: pakai pengganti paling mirip (gradien/siluet sesuai deskripsi), catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-signalops-east-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-signalops-east-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-signalops-east-final.md` — file ini.
4. Replika hasil build: `signalops-east/index.html`, `signalops-east/pricing.html`.
