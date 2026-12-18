# SPESIFIKASI REPLIKA — HarborVault Studio (HarborVault Studio)
# URL: https://harborvaultstudio.example
# JENIS SITUS: Company profile / landing page (studio kreatif berorientasi portfolio)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: HANYA ~/workspace/design-prompts/gallery-research-2026-11-22.md
# (bagian "11. HarborVault Studio") dan ~/workspace/replika-website/gallery-fase-0-batch1-2026-11-22.md
# (bagian "11. HarborVault Studio"). Tidak ada observasi live tambahan pada pass ini.

---

## 1. IDENTITAS
- Nama situs: HarborVault Studio (HarborVault Studio)
- URL: https://harborvaultstudio.example
- JENIS SITUS: Company profile / landing page (studio kreatif berorientasi portfolio). Menampilkan studio, selected work, layanan, liputan pers, dan journal, serta mengundang enquiry proyek. Bukan e-commerce, SaaS, blog saja, marketplace, atau situs komunitas — tanpa toko, keranjang, harga, akun, atau dashboard.
- Judul halaman: "HarborVault Studio | Global Creative Studio for Real World Brands"
- Tanggal observasi: 22 Nov 2026
- Detail HarborVault Studio: https://harborvaultstudio.example (256.9K impressions, 2.4K outbound; Style: Minimal, Clean, 3D, Animation, Large Type, Editorial; React, Motion, a site builder Sites, a smooth-scroll library, a tag manager/Analytics)

## 2. PETA SITUS
- Arsitektur: MULTI-PAGE. Halaman top-level, semua dicapai dari navigasi atas yang persisten (dan diulang di footer).
- Halaman top-level:
  - Home — https://harborvaultstudio.example (tautan logo)
  - About — https://harborvaultstudio.example
  - Work — https://harborvaultstudio.example (catatan: slug tidak biasa "work-grid", bukan "/work")
  - Journal — https://harborvaultstudio.example
  - Contact — https://harborvaultstudio.example (tombol hitam "Contact" kanan-atas, juga footer)
- Hirarki: Home halaman induk/utama; About, Work, Journal, dan Contact adalah sibling-nya.
- Anak:
  - Home → Work → halaman case-study individual di bawah /work/… (homepage "Selected Works" menaut ke sana; contoh nama yang terlihat di homepage: FieldNtry dan Marisa Delvane)
  - Home → Journal → halaman artikel individual di bawah /journal/… (homepage "Journal" menaut ke sana; contoh terlihat: "The 80/20 rule: A guide to a well-balanced branding ecosystem")
- Halaman legal hanya-footer:
  - Privacy Policy — https://harborvaultstudio.example
  - Terms & Conditions — https://harborvaultstudio.example
- Tautan keluar (footer): profil sosial, terverifikasi untuk Lensfeed: https://harborvaultstudio.example (tautan Cliptok Social dan Pinboardly juga ada di footer; URL-nya tidak tercatat dalam pass Fase 0 ini).
- Tanpa halaman di balik login, paywall, atau langganan.
- Urutan replikasi: Homepage + Work (work-grid) + About + Contact, plus satu template case-study dan satu template artikel journal, karena Work dan Journal adalah tipe konten inti.
- Sifat konten: sebagian besar konten marketing statis. Tanpa harga live, stok, feed, hasil pencarian, atau data berbasis API. Tanpa pemutar video, audio, peta, atau embed Streamtube/Lensfeed/a search company Maps di homepage; tautan sosial hanya outbound. Bahasa: Inggris saja, tanpa pemilih bahasa. Tema: terang (latar putih, teks hitam) seluruhnya; tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Teks utama: hitam ~#000000–#111111 (perkiraan)
- Tombol/pill navigasi kiri: abu muda ~#EDEDED–#F2F2F2 (perkiraan) — pill About / Work / Journal
- Tombol "Contact": hitam ~#000000 dengan teks putih (perkiraan)
- Aksen hero (lingkaran): metallic silver/perak, neon lime-green ~#B8FF00–#C6FF2E (perkiraan), hitam dengan api biru ~#2E6BFF (perkiraan), merah/oranye ~#FF3B1F–#FF7A00 (perkiraan), lavender ~#C9B8E8 (perkiraan) dengan dark rose ~#7A2E4A (perkiraan)
- Footer wordmark: efek chrome/kaca — gradasi perak/abu-biru (perkiraan), bukan satu warna datar
- Tidak ada kode hex yang dipublikasikan di halaman HarborVault Studio maupun halaman live — semua hex di atas adalah perkiraan visual dari deskripsi, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Wordmark "HarborVault Studio": hitam, condensed, tebal, lowercase, di tengah header; footer memakai wordmark "HarborVault Studio" chrome/kaca yang sangat besar.
- Hero: "Welcome to the harborverse." / "A creative ecosystem for real world brands." dalam bold small type.
- Judul section dan nama karya: bold, huruf kapital semua pada tagline karya (mis. "REAL STORIES, MASTERFULLY TOLD").
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque condensed bold yang mirip.
- Radius sudut: besar/membulat penuh pada pill navigasi dan tombol "Contact" (pill button); lingkaran hero berbentuk lingkaran penuh.
- Bayangan: tidak tercatat — jangan ditambahkan.

## 5. LAYOUT UMUM
- Latar putih, desain bold dan playful.
- Header: satu baris, persisten. Kiri-atas: pill button abu muda About / Work / Journal (live; preview the gallery menunjukkan About / Work / News). Tengah: wordmark "HarborVault Studio" hitam condensed tebal lowercase. Kanan-atas: pill hitam "Contact". Navigasi atas diulang di footer.
- Hero: baris horizontal lima lingkaran besar, sebagian terpotong di tepi halaman.
- Footer: wordmark "HarborVault Studio" chrome/kaca yang sangat besar, kontak, tautan sosial, tautan legal.
- Lebar maksimum, padding sisi, dan jarak antar-section: tidak tercatat dalam catatan — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai catatan):
1. Header (persisten)
2. Hero — baris lima lingkaran + "Welcome to the harborverse." / "A creative ecosystem for real world brands."
3. H1 — "HarborVault Studio is a global creative studio building for the deeply invested, the sick start-ups and the cool g…" (TERPOTONG di catatan — lihat section 7 dan 12)
4. Selected Works — FieldNtry, Marisa Delvane, Homeset, KLOV, Vace + "See All Work"
5. Services — Brand, Digital, Content, Motion, Print
6. Press / logo pers — termasuk Ledger Weekly, The Snare, P&Q Awards, Quick Firm, Maker Review, Hypefold, MX, It's Good Here, Highstreetly, Hazed, Voguera, Compound Mag
7. Press & Perspectives — "The 80/20 Rule of Social Content", "Building Vace", "A Brand Universe vs. a Brand Guide"
8. Journal — contoh: "The 80/20 rule: A guide to a well-balanced branding ecosystem"
9. CTA + enquiry form — "IT STARTS IN THE HarborVault Studio" + form (Full name / Your e-mail / Your message / Submit)
10. Footer — hello@harborvaultstudio.example, "Grounded in Perth & Sydney. Built for the world.", © 2026 HarborVault Studio, Lensfeed / Cliptok Social / Pinboardly, Privacy Policy / Terms & Conditions, wordmark "HarborVault Studio" chrome/kaca sangat besar
- Catatan urutan: catatan Fase 0 menyebut section homepage sebagai: hero ("Creative studio for real world brands", kantor tercantum London / New York / Jakarta), Selected Works, Services, logo pers, Journal, form enquiry, dan footer. Urutan "Press & Perspectives" relatif terhadap "Journal" mengikuti urutan struktur di code pada research file; urutan persis antar keduanya tidak sepenuhnya terverifikasi — lihat section 12.
- Halaman Work (work-grid), About, Contact, template case-study, template artikel journal: isi per-section di luar homepage TIDAK tercatat verbatim dalam catatan — hanya struktur/navigasinya yang tercatat (lihat section 7.11 dan 12). Jangan dikarang.

## 7. PER SECTION
### 7.1 Loader
- Tidak tercatat dalam research file maupun file Fase 0. Tidak ada loader yang dicatat — lihat section 12. Jangan ditambahkan.

### 7.2 Header (persisten, semua halaman)
- Kiri: pill button abu muda, berurutan: About / Work / Journal (live; preview the gallery menunjukkan About / Work / News — perbedaan ini dicatat apa adanya; spesifikasi mengikuti live).
- Tengah: wordmark "HarborVault Studio" hitam condensed tebal lowercase. Klik logo → Home (https://harborvaultstudio.example).
- Kanan: pill hitam "Contact" → https://harborvaultstudio.example
- Tidak ada: kolom pencarian, ikon keranjang/akun, pemilih bahasa, toggle gelap/terang, jam live. Perilaku header saat scroll tidak tercatat.

### 7.3 Hero
- Baris horizontal lima lingkaran besar, sebagian terpotong di tepi halaman (the gallery preview):
  1. metallic bubbles
  2. neon lime-green gridded sphere
  3. black circle with blue flame
  4. red/orange striped sphere
  5. lavender circle with dark rose/flower
- Nama gambar yang sama di code: "HarborVault Studio Brand", "Organic Flower", "Liquid Gradient", "Plant Lilac", "Microorganism" — kelima gambar diduplikasi, mengindikasikan looping marquee/carousel.
- Kiri-bawah hero, bold small type, verbatim:
  - "Welcome to the harborverse."
  - "A creative ecosystem for real world brands."
- Live: header ter-render tapi baris lingkaran dan heading TIDAK ter-paint di sesi observasi setelah ~5 detik (halaman tetap putih; struktur dikonfirmasi di code).
- H1 (dari code, TERPOTONG di catatan — tulis apa adanya, JANGAN dilengkapi):
  - "HarborVault Studio is a global creative studio building for the deeply invested, the sick start-ups and the cool g…"
- Kantor tercantum di hero menurut Fase 0: London / New York / Jakarta.
- Tombol di hero: tidak tercatat — jangan ditambahkan.

### 7.4 Selected Works
- Judul section: "Selected Works" (sebagaimana dirujuk di Fase 0: homepage "Selected Works" menaut ke halaman case-study individual).
- Daftar karya, verbatim (nama + tagline):
  - FieldNtry — "REAL STORIES, MASTERFULLY TOLD"
  - Marisa Delvane — "A DIGITAL SANCTUARY FOR A GLOBAL FASHION MUSE"
  - Homeset — "A SECOND HOME FOR THE SPORTING SPIRIT"
  - KLOV — "ADULT PERFORMANCE WITH SCHOOLYARD ENERGY"
  - Vace — "HUMAN LONGEVITY, ENGINEERED"
- Tautan: "See All Work" → Work (work-grid).
- Gambar tiap karya: tidak dideskripsikan satu per satu dalam catatan — lihat section 12.

### 7.5 Services
- Judul section: "Services" (sebagaimana dirujuk di Fase 0).
- Daftar layanan, verbatim, berurutan:
  - Brand
  - Digital
  - Content
  - Motion
  - Print
- Deskripsi tiap layanan: tidak tercatat — jangan dikarang.

### 7.6 Press / logo pers
- Logo pers yang tercantum (termasuk): Ledger Weekly, The Snare, P&Q Awards, Quick Firm, Maker Review, Hypefold, MX, It's Good Here, Highstreetly, Hazed, Voguera, Compound Mag.
- Judul section dan urutan logo: tidak tercatat — jangan dikarang.

### 7.7 Press & Perspectives
- Judul section: "PRESS & PERSPECTIVES" (sebagaimana tercatat di struktur code).
- Artikel, verbatim:
  - "The 80/20 Rule of Social Content"
  - "Building Vace"
  - "A Brand Universe vs. a Brand Guide"
- Penulis, tanggal, dan ringkasan: tidak tercatat — jangan dikarang.

### 7.8 Journal (homepage)
- Judul section: "Journal" (sebagaimana dirujuk di Fase 0).
- Contoh artikel yang terlihat di homepage, verbatim:
  - "The 80/20 rule: A guide to a well-balanced branding ecosystem"
- Perhatian: judul ini BERBEDA huruf besar/kecilnya dari "The 80/20 Rule of Social Content" di section 7.7 — keduanya dicatat apa adanya sebagai dua judul yang berbeda; jangan disamakan.
- Artikel lain, tanggal, dan penulis: tidak tercatat — jangan dikarang.

### 7.9 CTA + enquiry form
- Judul CTA, verbatim:
  - "IT STARTS IN THE HarborVault Studio"
- Form enquiry, field berurutan, verbatim:
  - "Full name"
  - "Your e-mail"
  - "Your message"
  - Tombol: "Submit"
- Form tidak disubmit saat observasi. Placeholder, field wajib, dan pesan error: tidak tercatat — jangan dikarang.

### 7.10 Footer
- Email, verbatim: hello@harborvaultstudio.example
- Tagline lokasi, verbatim: "Grounded in Perth & Sydney. Built for the world."
- Baris copyright, verbatim: "© 2026 HarborVault Studio"
- Sosial: Lensfeed / Cliptok Social / Pinboardly. Lensfeed terverifikasi: https://harborvaultstudio.example URL Cliptok Social dan Pinboardly tidak tercatat.
- Legal: Privacy Policy (https://harborvaultstudio.example), Terms & Conditions (https://harborvaultstudio.example).
- Navigasi diulang di footer (Home / About / Work / Journal / Contact).
- Wordmark "HarborVault Studio" chrome/kaca yang sangat besar di footer.
- Alamat, nomor telepon: tidak tercatat — jangan ditambahkan.

### 7.11 Halaman Work, About, Contact, case-study, artikel journal
- Work — https://harborvaultstudio.example halaman daftar karya (slug "work-grid", bukan "/work"). Isi per-item di luar lima karya di section 7.4 tidak tercatat.
- About — https://harborvaultstudio.example isi halaman tidak tercatat verbatim.
- Contact — https://harborvaultstudio.example isi halaman tidak tercatat verbatim (selain tombol "Contact" dan form enquiry di homepage).
- Template case-study (contoh: FieldNtry): judul "FieldNtry", tagline "REAL STORIES, MASTERFULLY TOLD". Isi studi kasus tidak tercatat.
- Template artikel journal (contoh: "The 80/20 rule: A guide to a well-balanced branding ecosystem"): isi artikel tidak tercatat.
- Halaman-halaman ini dibangun sebagai template dari fakta yang tercatat saja; kekosongan isi dicatat di section 12 dan laporan verifikasi, bukan diisi karangan.

## 8. KOMPONEN & INTERAKSI
- Marquee hero: lima gambar lingkaran diduplikasi di code, mengindikasikan looping marquee/carousel gambar proyek melingkar di hero. Arah dan kecepatan marquee tidak tercatat.
- Wordmark footer: efek chrome 3D — statis sebagai gambar/teks berefek (sifat animasinya tidak tercatat).
- Animasi: sangat animasi (marquee scrolling + wordmark chrome 3D) — tetapi tanpa pemutar video, audio, peta, atau embed di homepage.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load — halaman putih kosong lalu hero muncul | auto (load) | Saat tiba halaman putih kosong dengan teks lengkap di DOM tetapi 0 gambar ter-decode; setelah ~8 detik hero muncul (baris gambar 3D melingkar — bunga lilac, gelembung, sphere kuning "HarborVault Studio", tanaman biru, pusaran cairan merah — terpotong di kedua tepi, di atas "Welcome to the harborverse. A creative ecosystem for real world brands."); tidak ada preloader bernama yang terlihat | tidak tercatat | Terverifikasi (observasi live batch 19, 23 Nov 2026, cloud browser, viewport 1920×999) |
| 2 | Marquee hero (lima lingkaran gambar proyek) | auto | Lima gambar lingkaran diduplikasi di code, mengindikasikan struktur marquee; sampel piksel ~6,5 detik pada baris hero menunjukkan lingkaran-lingkaran di posisi yang sama di awal dan akhir — marquee TIDAK bergerak di sampel ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah marquee benar-benar bergerak, arah dan kecepatannya (jangan klaim marquee ada sebelum terverifikasi) |
| 3 | Video hover kartu FieldNtry (Selected Works) | hover | Hover kartu FieldNtry memulai footage bergerak: still skateboarder di udara di atas ramp berubah menjadi pesepeda ber-jersey biru (nomor balap 21), dan setelah ~5 detik hover menjadi pemain rugby berbaju biru di tengah hujan; tanpa suara, tanpa kontrol terlihat | tidak tercatat | Terverifikasi (observasi live batch 19, 23 Nov 2026) |
| 4 | Transisi timed hero case-study FieldNtry | auto (setelah navigasi) | Hero layar penuh halaman https://harborvaultstudio.example menampilkan footage aerial jalan tanah saat tiba dan, setelah ~5 detik, frame hitam dengan wordmark serif krem "FieldNtry" — transisi berwaktu di dalam sekuens hero | tidak tercatat | Terverifikasi (observasi live batch 19, 23 Nov 2026) |
| 5 | Accordion "The Challenge" (halaman FieldNtry) | klik | Klik "The Challenge" mengembangkannya (× untuk menutup; "The Strategy" / "The Solution" tetap +), menampilkan dua paragraf yang dimulai "The creative production space is flooded with overly polished, homogenised agency websites…" | tidak tercatat | Terverifikasi (observasi live batch 19, 23 Nov 2026) |
| 6 | Scroll — intro & Selected Works tampil | scroll | Scroll menampilkan intro "HarborVault Studio is a global creative studio building for the deeply invested, the sick start-ups and the cool giants." dan "SELECTED WORKS" (FieldNtry, Marisa Delvane — judul coretan besarnya tampil terbalik cermin — Homeset, Vace, dll.); tidak ada waktu fade/parallax yang terukur | tidak tercatat | Terverifikasi — konten tampil saat scroll; fade/parallax tidak tercatat (observasi live batch 19, 23 Nov 2026) |
| 7 | Wordmark footer chrome 3D | auto | Wordmark "HarborVault Studio" besar berefek chrome/kaca di footer; apakah berefek animasi atau statis tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah wordmark bergerak/beranimasi |
| 8 | Scroll halaman (a smooth-scroll library) | scroll | Stack mencatat a smooth-scroll library; perilaku scroll persis (smoothed atau tidak) tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku scroll halaman |
| 9 | Video "Vace — HUMAN LONGEVITY, ENGINEERED" (halaman FieldNtry) | auto | Video terdaftar di DOM halaman FieldNtry sebagai "Unable to play media." — video tidak main di sesi ini | tidak tercatat | TIDAK terverifikasi di observasi (video tidak main di sini; perlu observasi ulang apakah video memang bisa diputar) |
| 10 | Klaim lama: tidak ada video/audio di homepage | auto | Klaim Fase 0: tidak ada pemutar video, audio, peta, atau embed di homepage — dibantah oleh observasi: kartu FieldNtry di homepage memutar video saat di-hover (baris 3) | tidak tercatat | TIDAK terverifikasi di observasi (klaim dibantah live 23 Nov 2026 — video hover ada di homepage; lihat §12) |
- Navigasi: tautan header/footer antar-halaman (Home, About, Work, Journal, Contact); "Selected Works" menaut ke halaman case-study di bawah /work/…; "Journal" menaut ke halaman artikel di bawah /journal/…; "See All Work" menaut ke Work (work-grid).
- Form enquiry: field Full name / Your e-mail / Your message / tombol Submit; tidak disubmit saat observasi — alur setelah submit tidak tercatat.
- State komponen (kosong/loading/error/hover/aktif/nonaktif): tidak tercatat — jangan ditebak.
- Filter/sort/pencarian, pagination, "load more", infinite scroll: tidak tercatat — jangan ditambahkan.
## 9. ALUR (jika ada)
- Navigasi antar-halaman: klik logo → Home; klik About / Work / Journal → halaman masing-masing; klik "Contact" → Contact; klik karya di Selected Works → halaman case-study di bawah /work/…; klik artikel Journal → halaman artikel di bawah /journal/…; klik "See All Work" → Work (work-grid); klik tautan footer → halaman yang sama atau halaman legal / profil sosial eksternal.
- Form enquiry: isi Full name → Your e-mail → Your message → Submit. Form tidak disubmit saat observasi; tidak ada alur checkout, keranjang, atau transaksi di situs ini.

## 10. RESPONSIF
- Ukuran layar observasi: tidak tercatat dalam research file maupun file Fase 0 (tidak ada viewport desktop/tablet/mobile yang disebutkan). Layout desktop, tablet, dan mobile BELUM TERVERIFIKASI — jangan ditebak dari deskripsi. Replika memakai layout satu kolom responsif dasar sebagai fallback dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada toko, keranjang, harga, akun, atau dashboard.
- Tidak ada harga live, stok, feed, hasil pencarian, atau data berbasis API.
- Tidak ada pemutar video, audio, peta, atau embed Streamtube/Lensfeed/a search company Maps di homepage; tautan sosial hanya outbound.
- Tidak ada pemilih bahasa (Inggris saja).
- Tidak ada toggle gelap/terang (tema terang seluruhnya).
- Tidak ada halaman di balik login, paywall, atau langganan.
- Tidak ada popup, banner cookie, atau newsletter yang tercatat — jangan ditambahkan.
- Tidak ada loader yang tercatat (lihat section 12) — jangan ditambahkan.

## 12. YANG BELUM PASTI
- H1 TERPOTONG: "HarborVault Studio is a global creative studio building for the deeply invested, the sick start-ups and the cool g…" — akhir kalimat tidak tercatat dalam research file; JANGAN dilengkapi karangan. Perlu dicek ulang di situs asli.
- Hero live TIDAK ter-paint di sesi observasi setelah ~5 detik (halaman tetap putih) — baris lingkaran dan heading dikonfirmasi dari code + preview the gallery, bukan dari render live. Perlu verifikasi render live.
- Perbedaan nav: preview the gallery menunjukkan About / Work / News, sedangkan live menunjukkan About / Work / Journal. Spesifikasi mengikuti live (Journal); "News" dicatat sebagai isi preview lama.
- Kantor: Fase 0 mencatat kantor hero London / New York / Jakarta, sedangkan footer mencatat "Grounded in Perth & Sydney. Built for the world." — kedua fakta dicatat apa adanya; hubungan/daftar kantor lengkap tidak terverifikasi dan tidak disatukan.
- Urutan persis section "Press & Perspectives" vs "Journal" di homepage tidak sepenuhnya terverifikasi.
- Isi halaman Work (work-grid), About, dan Contact di luar navigasi tidak tercatat verbatim; deskripsi layanan, gambar tiap karya, judul section press, penulis/tanggal artikel, placeholder form, dan perilaku header saat scroll tidak tercatat.
- URL Cliptok Social dan Pinboardly di footer tidak tercatat (hanya Lensfeed terverifikasi: https://harborvaultstudio.example).
- Loader: tidak tercatat ada/tidaknya — perlu dicek ulang (reload 2x, amati frame pertama).
- Warna hex: semua hex adalah perkiraan visual; tidak ada nama font yang dipublikasikan.
- Layout tablet/mobile: belum terverifikasi.
- Foto/gambar berhak cipta: lima gambar lingkaran hero dan gambar karya tidak bisa disalin mentah — replika memakai pengganti paling mirip dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Perbandingan berdampingan live (replika vs situs asli) TIDAK dilakukan pada pass ini.
- Konflik §8A (23 Nov 2026, observasi live batch 19): klaim "marquee hero looping" TIDAK terverifikasi — sampel piksel ~6,5 detik menunjukkan lingkaran hero statis; marquee dicatat BELUM TERAMATI, dan aturan "marquee hero harus tetap bergerak looping" tidak lagi didukung observasi — perlu observasi ulang sebelum dipertahankan.
- Konflik §8A (23 Nov 2026): klaim "tidak ada pemutar video di homepage" DIBANTAH — kartu FieldNtry di homepage memutar video saat di-hover; §8/§11 perlu diperbaiki (replika HTML tidak diubah pada pass ini — hanya dokumen).
- Load hero: sesi 22 Nov hero tidak ter-paint setelah ~5 detik; sesi 23 Nov hero muncul setelah ~8 detik — perilaku load lambat terverifikasi, tanpa preloader bernama.
- Video "Vace — HUMAN LONGEVITY, ENGINEERED" di halaman FieldNtry terdaftar "Unable to play media." di sesi 23 Nov — video tidak main di sini.
