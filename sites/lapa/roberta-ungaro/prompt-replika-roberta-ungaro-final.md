# PROMPT FINAL — REPLIKA 1:1 Kopi Senja 35 (kopisenja35.example)
# URL: https://kopisenja35.example
# JENIS SITUS: Portfolio (fotografer fashion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch HTTP 429) |
#   Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser live)
# Catatan: TIDAK ADA hex atau nama font yang terverifikasi dari situs/stylesheet.
# "Hijau terang (gaya #00FF00)" adalah PERKIRAAN VISUAL Fase 0; "Helvetica" yang disebut
# satu deskripsi pihak ketiga adalah THIRD-PARTY REPORTED.
# Build mengikuti FASE 0 bila sumber konflik (observasi browser live, paling baru).
# Spesifikasi lengkap: replika-roberta-ungaro-spesifikasi.md. Laporan perbedaan:
# replika-roberta-ungaro-laporan-beda.md. Replika hasil build:
# roberta-ungaro/index.html (+ beauty.html, about.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Kopi Senja 35 (https://kopisenja35.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "1. Reign SS22" tetap begitu. "All right are reserved (c) 2024"
  tetap begitu — typo "All right" JANGAN diperbaiki. "Sono nata a Palermo nel 1987…"
  tetap begitu — JANGAN diterjemahkan.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "All right are reserved" bukan "All rights are
  reserved". "realise" di paragraf Inggris About bukan "realize".
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Penomoran "1."–"60." (homepage) dan "1."–"51."
  (Beauty) jangan diubah. Tahun "1987", "2006", "2024" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah hero headline/subhead
  atau tombol CTA — situs asli TIDAK punya keduanya. JANGAN tambah contact block,
  scrim/chip gelap di belakang label, atau bio Lapa — itu rekomendasi generation
  prompt lama Tole, bukan situs asli. JANGAN karang caption homepage 31–60.
- JANGAN UBAH MODEL INTERAKSI. Daftar bernomor aslinya SEMUA ITEM TAMPIL SEKALIGUS
  dalam satu daftar vertikal panjang — jangan dibuat accordion, carousel, atau
  pagination. Gambar dimuat lazy (halaman awalnya sebagian besar putih kosong,
  hanya angka terlihat) — jangan dibuat semua gambar langsung tampil penuh.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: Home (Portfolio),
  Beauty, About. Jangan jadikan satu halaman panjang; jangan tambah halaman
  Stills&Accessories/Kids/Commercial/Privacy Policy yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Menu bernomor tetap di sisi kiri; "Contact" tetap kanan-atas;
  footer tetap di bawah dengan isi yang sama.
- JANGAN UBAH BERAT FONT. Tipe aslinya kecil dan fungsional — jangan dibuat display
  headline besar atau extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Intro splash transien TERAMATI (inspeksi 23 Nov
  2026): splash full-screen ~5 detik saat load dan replay di setiap navigasi
  kategori, aksen merah di Portfolio / hijau di Beauty — replika HARUS
  menampilkannya. Jangan tambah animasi scramble/glitch/fade lain yang tidak
  teramati (selain kemunculan gambar lazy-load yang teramati).
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto fashion berhak cipta — pakai stand-in
  gradien netral yang paling mirip (blok foto polos), catat itu sebagai perbedaan
  di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Kopi Senja 35 — https://kopisenja35.example — Portfolio (fotografer fashion, Milan).
Observasi: Fase 1 (Tole) 22 Nov 2026 — LIVE NOT VERIFIED (fetch HTTP 429); Fase 0
22 Nov 2026, 21:20–21:34 WIB (browser live).

## 2. PETA SITUS
Multi-page. Menu bernomor sisi kiri: 0 Portfolio (/), 1 Beauty (/beauty),
2 Stills&Accessories (URL tidak tercatat), 3 Kids (URL tidak tercatat),
4 Commercial (URL tidak tercatat), 5 About (/about/). "Contact" kanan-atas
(mailto:info(at)kopisenja35.example). Tautan "Privacy Policy" (URL tidak tercatat).
Tanpa login/paywall. Konten STATIS, dipimpin gambar; gambar dimuat lazy.
Italia + Inggris (About bilingual). Tema TERANG — latar putih, tipe/tautan hijau
terang (gaya #00FF00, perkiraan visual). Tanpa toggle gelap/terang, tanpa pemilih bahasa.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
Latar putih; tipe/tautan hijau terang gaya #00FF00 (perkiraan visual Fase 0).
Tidak ada warna lain yang tercatat. KONFLIK: dua deskripsi pihak ketiga
bertentangan — Lapa (Jan 2025): latar GELAP; Palate (2026): halaman putih dengan
tipe merah kecil tebal. Keduanya tidak terverifikasi live. Build mengikuti Fase 0.

## 4. TIPOGRAFI
Tipe kecil, fungsional, sekunder terhadap fotografi — label dan caption, bukan
display headline. Tidak ada nama font yang dipublikasikan situs. Satu klaim pihak
ketiga (Palate, third-party reported) menyebut "tiny bold red Helvetica" — klaim
pihak ketiga, bukan nilai terverifikasi, dan warnanya bertentangan dengan Fase 0.
Berat font tidak terukur — jangan ditebak.

## 5. LAYOUT UMUM
Menu bernomor di sisi kiri, daftar foto bernomor panjang di area utama, "Contact"
di kanan-atas. Homepage dipimpin menu + wordmark "Kopi Senja 35" — tanpa
headline/subhead, tanpa hero terpisah; daftar foto ITU halamannya. Footer tanpa
heading kolom.

## 6. URUTAN SECTION (per halaman, atas ke bawah)
- Homepage (/): menu kiri + "Contact" kanan-atas + wordmark → daftar foto 1–60
  dengan caption → footer → banner cookie.
- Beauty (/beauty): menu + "Contact" + wordmark → heading "Beauty" → daftar
  gambar 1–51 tanpa caption → footer.
- About (/about/): menu + "Contact" + wordmark → heading "Kopi Senja 35" →
  paragraf bio (Italia, Inggris) → paragraf majalah (Italia) → footer.

## 7. PER SECTION (teks verbatim)
### Menu / navigasi
"0 Portfolio" → /; "1 Beauty" → /beauty; "2 Stills&Accessories", "3 Kids",
"4 Commercial" (URL tidak tercatat); "5 About" → /about/. Kanan-atas: "Contact"
(mailto:info(at)kopisenja35.example). Tautan "Privacy Policy". Wordmark:
"Kopi Senja 35".

### Homepage — daftar foto 1–60
Pola: nomor + foto fashion + caption. Caption 1–30 verbatim:
1. Reign SS22 — 2. Max Mara — 3. L'Oreal — 4. Pinko — 5. Loro Piana —
6. Dolce&Gabbana — 7. Ferragamo — 8. Pinko Kids — 9. Vogue — 10. Bvlgari —
11. Pomellato — 12. Elle — 13. Max Mara — 14. Emporio Armani — 15. Versace —
16. Zara — 17. Roberto Cavalli — 18. Vogue — 19. Elle — 20. Max Mara —
21. Loro Piana — 22. Elisabetta Franchi — 23. Vogue — 24. Versace — 25. Elle —
26. Vogue — 27. Vogue — 28. Vogue — 29. Vogue — 30. Vogue.
Item 31–60: ADA (total 60 item), tetapi caption-nya TIDAK TERCATAT — tampilkan
nomor + penanda "[caption not recorded]", JANGAN dikarang. TIDAK ADA
headline/subhead/hero. Gambar dimuat lazy.

### Banner cookie
"We use cookies to provide you with a better navigation experience. Learn more"
+ tombol "DENY" dan "ACCEPT".

### Footer
"info(at)kopisenja35.example", "Privacy Policy", field email Newsletter
(placeholder "yourname@kopisenja35") + tombol "Subscribe" + "(I accept the terms)",
"Instagram", "All right are reserved (c) 2024" (sic — pertahankan typo).

### Beauty (/beauty)
Heading: "Beauty". Daftar gambar bernomor 51 item ("1."–"51."), TANPA caption.
Semua alt-text: "Milan fashion and beauty photography by Kopi Senja 35".

### About (/about/)
Heading: "Kopi Senja 35".
Italia: "Sono nata a Palermo nel 1987, fotografo da quando avevo 16 anni. Sono arrivata a Milano nel 2006 con un viaggio di sola andata e con la speranza di riuscire a realizzare ciò che avevo sempre sognato, vivere della mia passione."
Inggris: "I was born in Palermo in 1987, I have been taking pictures since I was 16. I moved to Milan in 2006, one way, hoping to realise my long-standing dream, to live off my passion."
Majalah (Italia): "Nel corso degli anni ho lavorato per importanti riviste come Vogue, Elle, Glamour, Marie Claire, Vanity Fair, Harper's Bazaar, Grazia, D - Repubblica, Amica, Io Donna, L'Officiel, Dazed e tanti altri."
JANGAN terjemahkan teks Italia.

## 8. KOMPONEN & INTERAKSI
- Daftar bernomor: SEMUA ITEM TAMPIL SEKALIGUS (bukan accordion/carousel/pagination).
- Lazy loading gambar: halaman awalnya sebagian besar putih kosong, hanya angka
  terlihat; gambar muncul saat di-scroll.
- Menu bernomor: tautan antar-halaman. State aktif halaman saat ini TIDAK tercatat.
- Banner cookie: DENY / ACCEPT (perilaku setelah klik tidak tercatat rinci).
- Newsletter: field + "Subscribe" + "(I accept the terms)" (perilaku submit tidak
  tercatat — jangan karang pesan sukses).
- "Contact": mailto:info(at)kopisenja35.example.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Intro splash full-screen saat load | load | Splash full-screen: "Kopi Senja 35" gothic merah raksasa di atas putih, nav merah bernomor + banner cookie; splash hilang sendiri setelah ~5 detik dan grid portfolio muncul; tanpa preloader text/counter | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 2 | Intro splash replay di setiap navigasi kategori, aksen per halaman | klik (navigasi kategori) | Klik "Beauty" memutar ulang intro splash — kali ini script hijau "Kopi Senja 35" dengan nav hijau — dan grid Beauty baru muncul setelah tunggu ~5 detik (0 gambar ter-decode saat capture); aksen merah di Portfolio, hijau di Beauty | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 3 | Lazy loading gambar saat scroll | scroll | Halaman awalnya sebagian besar putih kosong dengan hanya angka terlihat; gambar termuat saat masuk tampilan | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; dikonfirmasi inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 4 | Nav kiri, wordmark tengah, dan "Contact" pinned saat scroll | scroll | Nav kiri, "Kopi Senja 35" di tengah, dan "Contact" tetap pinned sementara grid portfolio dua kolom scroll di bawahnya; tanpa parallax atau scroll-jacking | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 5 | Grid portfolio statis saat rest | rest | Tidak ada gerakan kontinu di grid portfolio antar rest 5 detik — foto-foto statis; satu-satunya perubahan saat rest adalah splash intro menghilang dan grid muncul | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 6 | Hover "Beauty" di nav — tanpa perubahan terlihat | hover | Hover "Beauty" di nav tidak menghasilkan perubahan terlihat di screenshot (teks merah tidak berubah) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi Fase 2 batch 35, 23 Nov 2026, live cloud browser) |
| 7 | Fade-in tiap gambar full-bleed saat masuk viewport | scroll | Gambar memudar masuk perlahan saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; inspeksi 23 Nov melihat gambar termuat saat masuk tampilan tanpa fade yang teramati) |
| 8 | Smooth scrolling | klik | Gulir halus antar-section | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; inspeksi 23 Nov: scroll normal, tanpa scroll-jacking) |
| 9 | Scale/opacity halus gambar saat hover | hover | Gambar membesar sangat sedikit atau berubah opasitas saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku hover/klik gambar di dalam grid tidak dites di inspeksi 23 Nov |
| 10 | Scramble/glitch | load | Teks teracak/ber-glitch lalu tersusun | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada animasi fade/scramble/glitch yang teramati di screen ini |
| 11 | Video / counter / carousel / accordion / modal | — | Tidak ada video, counter, carousel, accordion, atau modal yang dites — keberadaan/perilakunya tidak diketahui | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak ada video, counter, carousel, accordion, atau modal yang dites di inspeksi 23 Nov |
| 12 | Submit Newsletter / klik DENY-ACCEPT cookie | klik | Form Newsletter ("yourname@kopisenja35", "Subscribe") dan tombol cookie DENY/ACCEPT — perilaku setelah klik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: form Newsletter dan DENY/ACCEPT cookie tidak diklik di inspeksi 23 Nov |

- Tidak ada filter/sort/search, pagination, atau "load more" yang tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: menu →
halaman terkait; "Contact" → mailto; DENY/ACCEPT → banner ditutup; isi field
Newsletter → "Subscribe" (hasil tidak tercatat).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan
ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada headline/subhead/hero di homepage; tidak ada tombol CTA; tidak ada
video, audio, peta, penampil 3D, atau embed; tidak ada pengalih bahasa; tidak ada
toggle gelap/terang; tidak ada form selain field Newsletter; tidak ada kolom
pencarian, keranjang, checkout; tidak ada popup/modal selain banner cookie; tidak
ada testimonial/quote; tidak ada harga/statistik selain penomoran daftar dan tahun.
Halaman Stills&Accessories, Kids, Commercial, Privacy Policy ada di menu tetapi
isi/URL tidak tercatat — tidak dibangun pada pass ini. Skema GELAP, situs SATU
HALAMAN, contact block tambahan, scrim/chip gelap, dan bio Lapa dari generation
prompt lama Tole SENGAJA tidak diterapkan — itu bukan situs asli (aturan Moy).

## 12. YANG BELUM PASTI
- KONFLIK WARNA (Critical): Lapa (latar gelap) vs Palate (putih + tipe merah) vs
  Fase 0 live (putih + tipe hijau terang). Build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK WARNA/AKSEN + SPLASH (inspeksi animasi Fase 2 batch 35, 23 Nov 2026,
  live): aksen MERAH di Portfolio dan HIJAU di Beauty, dengan intro splash
  full-screen bergaya gothic/script raksasa yang hilang sendiri setelah ~5 detik
  dan replay di setiap navigasi kategori — bertentangan dengan Fase 0 (tipe hijau
  terang di semua halaman, tipe kecil fungsional tanpa headline besar). Perlu cek
  ulang live; build belum diubah.
- KONFLIK LAYOUT GRID (inspeksi 23 Nov 2026): grid portfolio DUA KOLOM teramati
  live, sementara spesifikasi mencatat daftar SATU KOLOM. Perlu cek ulang live.
- Penomoran Beauty melompati nomor 20, 24, 25, 38, 39, 42 (inspeksi 23 Nov 2026:
  item bernomor "1."–"51.", 42 gambar di DOM) — bertentangan dengan catatan 51
  item bernomor berurutan. Perlu cek ulang live.
- KONFLIK STRUKTUR: generation prompt Tole (satu halaman, gelap) vs Fase 0
  (multi-page, terang). Build mengikuti Fase 0.
- Caption homepage 31–60 — tidak tercatat; jangan dikarang.
- Isi tiap foto (home 1–60, Beauty 1–51) — tidak tercatat rinci; pakai stand-in.
- URL + isi Stills&Accessories, Kids, Commercial, Privacy Policy — tidak tercatat.
- Bio Lapa ("…moved to Iceland…") — tidak terverifikasi live; TIDAK dibangun.
- Proyek "Dermolab - Glass Skin Campaign" — terindeks search, tidak terverifikasi
  live, tidak muncul di daftar homepage Fase 0; TIDAK dibangun pada pass ini.
- Galeri Lapa https://kopisenja35.example mengembalikan "not found".
- Posisi persis banner cookie dan wordmark, perilaku menu saat scroll, penanda
  halaman aktif, perilaku klik DENY/ACCEPT, perilaku submit Newsletter, URL tujuan
  "Learn more", title tag, lebar maksimum/padding/jarak, paragraf About lain —
  TIDAK tercatat.
- Footer Beauty/About diasumsikan sama dengan homepage — tidak terverifikasi terpisah.
- Layout tablet/mobile — belum terverifikasi. Loader/preloader — tidak disebutkan
  di kedua sumber.
- Semua hex dan nama font — tidak terverifikasi dari situs/stylesheet. "Hijau
  terang (gaya #00FF00)" adalah perkiraan visual Fase 0; "Helvetica" adalah
  third-party reported.
- Foto berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: roberta-ungaro/index.html — menu bernomor kiri + daftar 60 item
  (caption 1–30 verbatim; 31–60 nomor + penanda "[caption not recorded]").
- Beauty: roberta-ungaro/beauty.html — heading "Beauty" + 51 item bernomor tanpa
  caption, alt-text "Milan fashion and beauty photography by Kopi Senja 35".
- About: roberta-ungaro/about.html — heading "Kopi Senja 35" + tiga paragraf verbatim.
- Halaman 2/3/4 (Stills&Accessories, Kids, Commercial) dan Privacy Policy: TIDAK
  dibangun pada pass ini; tautannya memakai href="#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in gradien netral, catat sebagai perbedaan di
  laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-roberta-ungaro-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-roberta-ungaro-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-roberta-ungaro-final.md` — file ini.
4. Replika hasil build: `roberta-ungaro/index.html`, `roberta-ungaro/beauty.html`,
   `roberta-ungaro/about.html`.
