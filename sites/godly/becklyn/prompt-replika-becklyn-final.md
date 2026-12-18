# PROMPT FINAL — REPLIKA 1:1 Threadline East (threadlineeast.example /en)
# URL: https://threadlineeast.example (redirect ke /en)
# JENIS SITUS: Portfolio / company profile (agensi digital — design-driven tech agency, Stuttgart/Ludwigsburg)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini atau Godly, dan
# TIDAK ADA analisis pihak ketiga yang melaporkan hex/font untuk situs ini. Semua hex di
# bawah adalah PERKIRAAN VISUAL, bukan nilai stylesheet.
# KONFLIK SUMBER: catatan Tole vs Fase 0 berbeda pada tema, paragraf intro hero, paragraf
# About, dan daftar nav — build mengikuti FASE 0 (observasi browser live, paling baru).
# Spesifikasi lengkap: replika-becklyn-spesifikasi.md. Laporan perbedaan:
# replika-becklyn-laporan-beda.md. Replika hasil build:
# Threadline East/index.html (homepage), Threadline East/about.html (About), Threadline East/cases.html (Cases).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Threadline East (https://threadlineeast.example versi Inggris /en) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "We transform ideas into Websites." tetap begitu.
  "Brand, Configurator & Website for a Concept House," tetap berakhir koma.
  "Modern websites für brand and marketing experiences" tetap memakai "für" seperti tercatat.
  "Seek+ Find" (heading) dan "Seek + Find" (tautan footer) adalah dua ejaan berbeda yang
  tercatat — jangan diseragamkan.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "für" di deskripsi Modern Websites dan koma akhir di
  deskripsi Neohaus dipertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Badge nav "20" (case count) jangan diubah. Nomor
  services 00–06 jangan diubah. Tanggal blog "17.09.2025" jangan diubah formatnya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah custom cursor, JANGAN
  tambah pause control untuk rotating word, JANGAN merender nama partner sebagai teks,
  JANGAN tambah tombol CTA di hero selain tautan "More about us" — meskipun audit format
  lama Tole merekomendasikan semua itu. JANGAN "memperbaiki" copy (jangan ganti paragraf
  intro hero atau About dengan varian Tole yang lebih panjang — build mengikuti Fase 0).
- JANGAN UBAH MODEL INTERAKSI. Headline hero aslinya tercatat sebagai teks statis di Fase 0 —
  jangan dibuat animasi rotasi dengan kata karangan. Toggle Dark/Light aslinya tombol
  eksplisit — bangun sebagai toggle yang berfungsi. Banner cookie aslinya tampil tanpa ada
  yang diterima — tampilkan bannernya saja, jangan simulasikan persetujuan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page (homepage + About + Cases);
  jangan jadikan satu halaman panjang, jangan tambah halaman Blog/Services/Jerman yang
  isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Heading "Seek+ Find" adalah heading kontak footer (dan heading Blog)
  — tetap di tempatnya. Tautan footer tetap satu daftar tanpa kolom.
- JANGAN UBAH BERAT FONT. Berat font tidak tercatat — pakai 500 untuk headline dan 400
  untuk body sebagai pendekatan, jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Bila ada teks beranimasi, tampilkan keadaan akhir yang
  bisa dibaca ("We transform ideas into Websites."), bukan cuplikan tengah animasi.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Imagery case berhak cipta — pakai stand-in gradien;
  kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Threadline East — https://threadlineeast.example (redirect ke /en) — Portfolio / company profile (agensi
digital, design-driven tech agency; Threadline East GmbH, Ludwigsburg near Stuttgart, Germany).
Default bahasa Jerman; versi Inggris di /en. Observasi: Fase 1 (Tole) 22 Nov 2026
(text/DOM fetch) + Fase 0 22 Nov 2026, 21:20–21:44 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage /en; About /en/about; Cases (URL persis tidak tercatat);
Blog (Seek+Find); Services /services; Contact (item nav). Nav (Fase 0): Intro, About,
Solutions, Cases (badge "20"), Blog (Seek+Find), Contact. Switch bahasa DE/EN (redirect
ke /en teramati). Tanpa login/paywall. Konten STATIS; tidak ada video di homepage.
Tema GELAP default + toggle Dark/Light eksplisit (Fase 0).

## 3. PALET WARNA (semua perkiraan visual — BUKAN nilai stylesheet, BUKAN third-party reported)
Latar gelap default ±#111111; teks near-white ±#f2f2f2; sekunder abu ±#9a9a9a;
garis ±#2a2a2a; mode terang latar ±#f5f5f3, teks ±#111111. TIDAK ADA warna aksen yang
diklaim — jangan tambah warna aksen terang. Tidak ada hex/font yang dipublikasikan situs
ini atau dilaporkan pihak ketiga.

## 4. TIPOGRAFI
Tidak ada nama font yang dipublikasikan/dilaporkan — system sans stack netral. Headline
besar plain sans statement; label section kecil uppercase; body plain faktual. Berat font
tidak tercatat (pendekatan: headline 500, body 400).

## 5. LAYOUT UMUM
Satu kolom tengah editorial: header → hero → cases → services → partners → team teaser
→ footer kontak. Case cards (judul + tags + deskripsi satu baris). Services numbered list
00–06, tiap baris tautan. Footer TANPA kolom — satu daftar tautan.

## 6. URUTAN SECTION
Homepage: Header/nav → Hero → Cases → Services & Solutions → Partners, Clients, Friends
→ Team teaser → Footer/kontak ("Seek+ Find") + banner cookie.
About: Header/nav → "We are Threadline East." → "This is us." / "Turning complexity into visual
clarity." → Team (3 anggota) → Prinsip interdisciplinarity → Services list → Footer + banner.
Cases: Header/nav → "Cases – Insights & Results" + 4 case tercatat → Footer + banner.

## 7. PER SECTION (teks verbatim)
### Header (semua halaman)
Kiri: wordmark "Threadline East". Tengah: "Intro", "About", "Solutions", "Cases" (badge "20"),
"Blog", "Contact". Kanan: switch "DE / EN" (EN aktif) + tombol toggle "Dark / Light"
(fungsional; default gelap).

### Hero (homepage)
Headline: "We transform ideas into Websites." (statis, keadaan akhir).
Paragraf intro — VERSI FASE 0: "Hi, we are Threadline East. As a design-driven tech agency, we
strive to combine innovative technologies with strong aesthetics to craft digital products
that users love. We are passionate about what we do – and we do it well."
Tautan: "More about us" (→ About). TIDAK ADA tombol CTA lain; TIDAK ADA foto hero tercatat.

### Cases (homepage + halaman Cases)
Heading: "Cases – Insights & Results".
- "ditix" — tags: Engineering, Design — "A Platform for Ticketing & Event Management."
- "Neohaus" — tags: Design, Engineering, Marketing — "Brand, Configurator & Website for a Concept House,"
- "Creditplus" — tags: Design, Engineering, Marketing — "A Website as a Living System for Customer Experience."
- "Wir sind Süden" — tags: Design, Engineering — "A Digital Experience Platform for Baden-Württemberg."
Tautan: "To all cases" (→ halaman Cases). Imagery case: stand-in gradien (gunakan mockup atau gambar generated sebagai pengganti foto.

### Services & Solutions (homepage; judul juga di About)
Heading: "Our Services & Solutions". Numbered list (tiap baris tautan; halaman detail tidak dibangun):
- "00" — "Overview" — "Solutions & Services Portfolio"
- "01" — "Business Applications" — "Tailored software for business solutions"
- "02" — "Modern Websites" — "Modern websites für brand and marketing experiences"
- "03" — "Customer Experiences" — "Visions and concepts for holistic digital worlds of experience"
- "04" — "Product Configurators" — "Digital Wizards and configurators for partial applications"
- "05" — "Mobile Apps" — "Native applications for iOS and Android"
- "06" — "Modern Commerce" — "E-commerce solutions for modern shop experiences"
Paragraf penutup: "As a digital agency, we combine strategic thinking with a keen sense for outstanding design and innovative technology."

### Partners, Clients, Friends (homepage)
Heading: "Partners, Clients, Friends." — isi daftar TIDAK tercatat (penanda; jangan karang nama).

### Team teaser (homepage)
Heading: "Meet the team". Tautan: "Meet everyone" (→ About).

### Footer / kontak (semua halaman)
Heading: "Seek+ Find". Kontak: "hello@threadlineeast.example", "07141 4888 660".
Tautan footer (satu daftar, tanpa kolom): "Certifications", "Privacy", "Imprint",
"Instagram", "LinkedIn", "Seek + Find". Baris copyright TIDAK tercatat (jangan dibuat).

### About (/en/about)
Heading: "We are Threadline East."
Paragraf intro — VERSI FASE 0: "Behind Threadline East are people who design, develop, think,
question – and together make great digital products. People with a passion for details,
high standards and honest communication."
Sub-heading: "This is us." / "Turning complexity into visual clarity."
Team: "Marvin" — "User Interface Designer" — "Designing impact by using insights.";
"Anni" — "User Experience Designer" (kutipan tidak tercatat);
"Thomas" — "Full Stack Engineer" — "Developing digital products with passion."
Prinsip: "Interdisciplinarity is at the core of our approach at Threadline East. In our projects,
people from strategy, design, engineering, marketing and project management work closely together."

### Blog (Seek+Find) — TIDAK dibangun pada pass ini
Heading: "Seek+ Find"; post pertama "Unic x Threadline East - Two paths become one", 17.09.2025.

### Banner cookie (semua halaman)
Banner Usercentrics, heading: "First things first." — tampil saja; tidak ada yang diterima;
body + label tombol TIDAK tercatat (penanda; jangan simulasikan persetujuan).

## 8. KOMPONEN & INTERAKSI
- Toggle Dark/Light: tombol eksplisit, fungsional (gelap default ↔ terang).
- Switch DE/EN: EN aktif; halaman Jerman tidak dibangun pada pass ini.
- Badge "Cases 20": angka 20 = case count.
- Rotating-word hero: diklaim Tole, kata alternatif TIDAK tercatat; Fase 0 mencatat headline
  statis — tampilkan headline final statis, tanpa rotasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Toggle Dark/Light (via panel service) | klik "light" di panel service | Seluruh halaman terbalik sekaligus: latar hitam → putih, teks putih → hitam; foto tim dan kartu blog tidak berubah; pill toggle berbalik sehingga "light" terisi hitam; tidak ada fade bertahap yang tertangkap | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Rotating-word hero | waktu (otomatis) | Kata terakhir "We transform ideas into …" berputar: "Insights." → "Conversations." → "Apps." → "Platforms." → "Experiences." — dengan jeda kosong sesaat (kata menghilang sebelum kata berikutnya muncul); 661/213.120 pixel halaman yang di-sample berubah dalam 4 detik, konsisten dengan satu kata yang berubah | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Panel service-navigation | klik "…" ("Service Navigation", kanan bawah) | Panel gelap membuka di kanan bawah berisi "Talky talky or chatty chatty?", email/telepon, toggle dark/light, dan DE/EN; lengkap di tampilan langsung setelah klik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Carousel tim | klik "Nächste" (next) | Strip tim horizontal bertranslasi ke kiri sekitar 2–3 orang (mis. Christoph/Marvin/Jana/Anni/Jakob → Marlon/Mike/Christoph/Marvin/Jana terlihat) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 5 | Dialog cookie Usercentrics | load (otomatis) | Dialog ("Cookie yes or no?") muncul di atas hero; "Adjust cookies" membuka panel settings (Essential on, Marketing off) dan "Deny" menutupnya dengan hanya cookie essential; pembukaan dialog itu sendiri bukan animasi berwaktu | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Pill navigasi bawah mengikuti scroll | scroll | Pill navigasi bawah ("Intro / About / Solutions / Cases 20 / Blog") mengikuti posisi scroll, dengan section saat ini di-highlight | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 7 | Elemen video di homepage | auto | Tidak ada video terlihat di homepage; tidak ada elemen video atau canvas di halaman | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 8 | Scroll reveals | scroll | Tidak ada yang terdeteksi: section cases, services, partners, team, dan blog tiba sudah terbentuk penuh di tiap lompatan scroll | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Custom cursor halus | mouse | Kursor kustom halus menghias tanpa menggantikan kursor sistem; perilaku tidak terverifikasi | tidak tercatat | TIDAK terverifikasi di observasi |
| 10 | Service rows bernomor highlight saat hover | hover | Baris service (00–06) ter-highlight saat hover dan berupa tautan nyata | tidak tercatat | TIDAK terverifikasi di observasi |
| 11 | Case cards lift sedikit saat hover | hover | Kartu case terangkat sedikit saat hover; hover state tidak tercatat | tidak tercatat | TIDAK terverifikasi di observasi |
| 12 | Case cards diulang sebagai marquee/loop di DOM | auto | Kartu case terulang di DOM seperti marquee/loop (fetch); apakah marquee bergerak tidak tercatat; tidak ada gerakan marquee yang terdeteksi di observasi batch 5 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati deret kartu case, cek apakah bergerak sebagai marquee |
| 13 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama |
| 14 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 15 | Hover state sistematis (case cards, service rows) | hover | Hover state tidak tercatat sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap komponen utama dan catat perubahannya |

- Case cards & service rows: tautan (halaman detail tidak dibangun — href "#" + komentar).
- State empty/loading/error/hover sistematis, filter/sort/search, pagination: TIDAK tercatat.

## 9. ALUR
Tidak ada form/keranjang/checkout/pencarian. Alur hanya navigasi: nav → halaman terkait;
"More about us" → About; "To all cases" → Cases; "Meet everyone" → About; toggle → tema
berganti; DE/EN → ganti bahasa (halaman Jerman tidak dibangun).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Fallback responsif dasar di replika adalah asumsi.

## 11. YANG TIDAK ADA
Tidak ada video di homepage; tidak ada audio, peta, atau 3D; tidak ada form, kolom
pencarian, keranjang, checkout, popup/modal (selain banner cookie), newsletter, atau
testimonial; tidak ada kolom footer; tidak ada baris copyright yang tercatat; tidak ada
harga/statistik selain badge "Cases 20" dan nomor 00–06; tidak ada showreel atau pricing.
Rekomendasi audit format lama Tole (tambah pause control, render nama partner, tambah
custom cursor, single-page) SENGAJA tidak diterapkan — aturan Moy.

## 12. YANG BELUM PASTI
- KONFLIK TEMA: Tole ("clean, light, editorial") vs Fase 0 (gelap default + toggle) — build
  mengikuti Fase 0; perlu cek ulang live.
- KONFLIK PARAGRAF INTRO HERO: Tole (panjang, "…creative approaches… generate relevance,
  resonance and results… Ludwigsburg near Stuttgart…") vs Fase 0 (pendek, "…strong
  aesthetics… We are passionate about what we do – and we do it well.") — build mengikuti Fase 0.
- KONFLIK PARAGRAF ABOUT: Tole ("…make great digital products possible. We are not just a
  team, but many perspectives that complement each other.") vs Fase 0 ("…make great digital
  products. People with a passion for details, high standards and honest communication.") —
  build mengikuti Fase 0.
- KONFLIK NAV: Tole 5 item (tanpa Contact) vs Fase 0 6 item (dengan Contact) — build mengikuti Fase 0.
- Badge "Cases 20": hanya dicatat Tole; perlu konfirmasi live.
- Rotating word, custom cursor/animasi: tidak terverifikasi; perlu observasi live.
- Semua hex: perkiraan visual; nama font: tidak ada yang dipublikasikan/dilaporkan; label
  tombol toggle persis: pendekatan.
- URL halaman Cases tidak tercatat persis (replika: cases.html). 16 dari 20 cases tidak tercatat.
- Blog: hanya heading + 1 post tercatat; halaman tidak dibangun. Services (/services): isi
  tercatat sebagian (eyebrow "Exploring Digital Future. Together.", heading "We create
  Digital Products and Experiences. For People.", tiga pilar, catatan partner Mayd) tapi
  halaman tidak dibangun pada pass ini. Halaman Jerman dan halaman Contact terpisah: tidak dibangun.
- Nama partner/klien, kutipan Anni, kalimat lanjutan Services versi Inggris, body + tombol
  banner cookie, title tag, perilaku header saat scroll, loader: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi. Foto berhak cipta: stand-in, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: Threadline East/index.html (satu halaman sesuai urutan section di atas).
- About: Threadline East/about.html. Cases: Threadline East/cases.html (4 case tercatat + penanda 16 case lainnya).
- Blog, Services terpisah, halaman Jerman, halaman Contact terpisah: TIDAK dibangun pada pass ini;
  tautan nav ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Halaman detail tiap service (00–06) dan tiap case: TIDAK dibangun (isi tidak tercatat);
  tautan memakai href "#" dengan komentar.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained, inline CSS+JS.
- Foto berhak cipta: stand-in gradien untuk imagery case, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-becklyn-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-becklyn-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-becklyn-final.md` — file ini.
4. Replika hasil build: `Threadline East/index.html`, `Threadline East/about.html`, `Threadline East/cases.html`.
