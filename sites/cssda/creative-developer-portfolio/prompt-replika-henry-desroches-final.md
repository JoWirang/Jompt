# PROMPT FINAL — REPLIKA 1:1 Sora Takahashi Plus (soratakahashiplus.example)
# URL: https://soratakahashiplus.example
# JENIS SITUS: Situs personal / portfolio + blog (digital garden), multi-page
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan di kedua sumber.
# Semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Spesifikasi lengkap: replika-henry-desroches-spesifikasi.md. Laporan perbedaan:
# replika-henry-desroches-laporan-beda.md. Replika hasil build:
# henry-desroches/index.html, henry-desroches/writing.html, henry-desroches/about.html.
# KONFLIK SUMBER: catatan Tole dan Fase 0 menggambarkan DUA versi situs yang berbeda
# (lihat §12). Build mengikuti FASE 0 (observasi browser live, paling baru).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end Sora Takahashi Plus yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Sora Takahashi Plus (https://soratakahashiplus.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "TRANS WOMEN ARE WOMEN. TRANS RIGHTS ARE HUMAN RIGHTS. FIX YOUR
  HEART OR DIE." tetap begitu. "(THE PERSONAL SITE & PORTFOLIO OF Sora Takahashi Plus FROM ONLINE)"
  tetap begitu. "(01) — Heaters From Friends & Brighter Minds Than Mine" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "…" di akhir kalimat pembuka About dipertahankan —
  kalimat itu terpotong di catatan, bukan akhir kalimat yang terverifikasi.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "© 2026" adalah tahun render JS saat observasi —
  jangan ganti tahun lain. "No track playing right now…" adalah snapshot 22 Nov 2026 —
  jangan karang lagu.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah konten dari catatan
  Tole yang bertentangan (gargoyle, "True Terrors of the New Dark Web", editor's letter,
  Selected works, daftar Articles 6, availability "Reach out and touch faith.") —
  konten itu TIDAK teramati di Fase 0. JANGAN tambah tautan email dari rekomendasi audit
  format lama Tole — situs asli (Fase 0) sudah punya hello@soratakahashiplus.example di footer.
- JANGAN UBAH MODEL INTERAKSI. Marquee aslinya ANIMASI — jangan dibekukan sebagai teks
  statis. Carousel FEATURED yang model interaksinya tidak tercatat JANGAN dibuat carousel
  yang diklik — tampilkan keempat kartu sekaligus.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: Home + Writing + About
  sebagai tiga file terpisah dengan navigasi antar-halaman yang berfungsi; jangan jadikan
  satu halaman panjang.
- JANGAN PINDAH ELEMEN. Baris banner trans-rights adalah baris paling atas DAN heading
  halaman About — tetap di kedua tempat itu.
- JANGAN UBAH BERAT FONT. Hero tampil tebal (teramati) — jangan dibuat extra-bold yang
  memecah kata; isi regular.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Keadaan kosong sesaat saat Writing load adalah keadaan
  transien — bukan konten; konten langsung tampil.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Gambar/foto berhak cipta — kartu FEATURED memakai
  kartu hitam judul-saja tanpa gambar; kalau harus memakai pengganti, catat itu sebagai
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Sora Takahashi Plus — "Sora Takahashi Plus From Online" — https://soratakahashiplus.example — Situs personal /
portfolio + blog (digital garden), multi-page. Observasi: Fase 1 (Tole) 22 Nov 2026
(text/DOM fetch) + Fase 0 22 Nov 2026, 21:20–21:34 WIB (browser).

## 2. PETA SITUS
Multi-page. Nav header: Articles (/writing), Notes, Micro, Case Studies. Menu/footer:
GARDEN — Articles ("Polished, complete guides and essays"), Notes ("The tending of seeds
and saplings of ideas"), Micro ("Temporal, fleeting whims and ephemera"), Case Studies
("Long-form project write-ups"); META — About (/about, "A portrait of the author as a
young man"), Now ("Current focus, soaring dreams and steady sightlines"), RSS
("Carefully-crafted and homegrown XML feeds"), Links ("Paths for stranger pastures on
the WWW"). Dibangun pada pass ini: Home, Writing, About. TIDAK dibangun: Notes, Micro,
Case Studies, Now, RSS, Links (isi tidak tercatat; tautan memakai href "#").
Tanpa login/paywall. Konten STATIS + widget live "Now Playing" Spotify + marquee animasi.
Inggris saja. Tema TERANG; tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai observasi)
Latar off-white #FAF9F6 (perkiraan visual); teks utama hitam #111111 (perkiraan visual);
teks sekunder abu gelap #555555 (perkiraan visual); kartu unggulan hitam #111111 dengan
teks off-white #FAF9F6 (perkiraan visual); garis pemisah abu terang #E5E2DC (perkiraan
visual). Tidak ada warna aksen yang teramati — jangan tambah warna aksen. TIDAK ADA hex
yang dipublikasikan di kedua sumber.

## 4. TIPOGRAFI
TIDAK ADA nama font yang dipublikasikan di kedua sumber — jangan karang nama font.
Hero raksasa huruf kapital semua, tebal (teramati); nav/label/isi sans, regular.
Judul hero dan judul section ("WRITING", "FEATURED") huruf kapital semua.

## 5. LAYOUT UMUM
Container konten dengan padding sisi; hero raksasa full-width; banner atas selebar
halaman; footer multi-kolom. Lebar maksimum dan jarak antar-section persis TIDAK tercatat.

## 6. URUTAN SECTION
Home: Banner atas → Header/nav → Hero → Widget "Now Playing" → Marquee → FEATURED → Footer.
Writing: Banner → Header/nav → "WRITING" → TOC (01)–(03) → Bacaan unggulan → Blogroll → Footer.
About: Banner (= heading halaman) → Surat → "What I do" → "The short version" →
"What I'm not" → "The slightly longer version" → "Now" → "The long version" →
"TL;DR" → "Colophon" → Footer.

## 7. PER SECTION (teks verbatim)
### Banner atas (semua halaman)
"TRANS WOMEN ARE WOMEN. TRANS RIGHTS ARE HUMAN RIGHTS. FIX YOUR HEART OR DIE."

### Header / nav
Wordmark "Sora Takahashi Plus From Online" (pendekatan — keberadaan wordmark tidak tercatat).
Tautan: Articles (/writing), Notes, Micro, Case Studies. Tanpa pencarian/CTA/toggle.

### Hero — Home
Judul raksasa: "Sora Takahashi Plus FROM ONLINE". Subhead: "(THE PERSONAL SITE & PORTFOLIO OF Sora Takahashi Plus FROM ONLINE)".
TIDAK ADA tombol di hero.

### Widget "Now Playing" — Home
Label "Now Playing" (Spotify). Isi (snapshot 22 Nov 2026): "No track playing right now…"
Jangan karang lagu, artis, atau album.

### Marquee — Home
Marquee ANIMASI kartu proyek unggulan (judul yang tercatat: keempat judul FEATURED).

### FEATURED — Home
Heading: "FEATURED". Empat kartu hitam, judul verbatim:
"DIALED IN" / "A THEME SWITCHER THAT'S ALREADY IN DARK MODE" / "MY NEW SITE, MY WAY" /
"LUMAFIELD". Deskripsi, gambar, tanggal, tautan tiap kartu TIDAK tercatat (penanda).

### Footer
Empat kolom, heading verbatim: "GARDEN" (Articles, Notes, Micro, Case Studies),
"META" (About, Now, RSS, Links), "ELSEWHERE" (Bluesky, GitHub, LinkedIn, Mastodon,
CodePen, Resume, Twitter), "CONTACT" (hello@soratakahashiplus.example).
Baris copyright: "© 2026 made with [emoji] in Denver, Colorado" (tahun di-render JS;
replika memakai 2026; glyph emoji persis tidak tercatat).

### Writing — /writing
Heading: "WRITING". TOC verbatim:
"(01) — Heaters From Friends & Brighter Minds Than Mine"
"(02) — Medium-Length Blog Posts & Tutorials"
"(03) — Code Snippets & Brave Beginnings of Ideas"
Bacaan unggulan: "Dark Forestry — notes on a new season for technologists".
Blogroll: "We Need To Rewild The Internet", "The Empire of AI", "I Deleted My Second Brain"
(daftar tidak lengkap — item lain tidak tercatat).

### About — /about
Heading halaman adalah baris banner trans-rights yang sama.
Surat, kalimat pembuka verbatim: "First things first, hello. My name is Sora Takahashi Plus, but you
can call me Sora Takahashi Plus From Online…" (terpotong di catatan).
"What I do": "Front-end Sora Takahashi Plus & designer — I design and build (occasionally
maintainable) websites & web products".
"The short version": berbasis Denver; "an ex-New Yorker… I was born in the wrong decade".
Section "What I'm not", "The slightly longer version", "Now", "The long version",
"TL;DR", "Colophon": heading tercatat, isi TIDAK tercatat (penanda).

### Konten versi Tole — DICATAT, TIDAK DIBANGUN
Hero "True Terrors of the New Dark Web" + gargoyle + weather stamp "— 48ºF @ N 39º 43’
31.56” W 104º 58’ 0.94” (Denver, Colorado) — 12:33 AM —"; editor's letter ("dear reader
*(and in fact, dear friend)*…"); verse + bio dengan strikethrough/highlight; availability
"I'm still taking on freelance projects on a case-by-case basis. Reach out and touch
faith. ↓"; Selected works 8 (Stripe, YouTube, The New York Times, Matter, Uber Eats x
Taco Bell, Ricky Michiels Casting, Data lands, Jessica Hische); Articles 6 ("I made a
Plex server" — "8 minute read"; "It doesn’t matter if it works" — "6 minute read"; "The
first thing I did last year was run"; "Things I did in 2025 that have nothing to do with
the internet" — "10 minute read"; "A Website To Destroy All Websites"; satu judul tidak
tercapture). Semua ini BERTENTANGAN dengan Fase 0 — lihat §12.

## 8. KOMPONEN & INTERAKSI
- Banner: teks statis. Nav: tautan antar-halaman. Hero: teks statis, tanpa tombol.
- Widget "Now Playing": snapshot statis (data live saat observasi).
- Marquee: animasi CSS loop (hormati prefers-reduced-motion).
- FEATURED: keempat kartu ditampilkan sekaligus (model interaksi carousel tidak tercatat).
- Footer: tautan teks. URL Notes/Micro/Case Studies/Now/RSS/Links/ELSEWHERE tidak tercatat.
- Writing: body ter-render kosong sesaat sebelum konten muncul (load lambat) — keadaan
  transien, bukan konten.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 5 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Ticker bawah bergeser ke kiri | auto | Ticker bawah ("HUMANS ONLY • 11:15 AM • 20.31°c • 31.56 • 23.2 • 6.36 • 2.02 • 3.14 …" berulang) sudah bergeser ke kiri antar screenshot 5 detik; gerakan kontinu | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 35) |
| 2 | Marquee kartu proyek unggulan bergerak | auto | Marquee animasi kartu proyek unggulan bergerak (loop CSS di replika); kecepatan/durasi persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 3 | Scroll halaman normal, hero naik dan konten baru terungkap | scroll | Satu langkah scroll menggerakkan hero ke atas dan menampilkan "A letter to Sora Takahashi Plus from Online" dan teks case-study; ticker tetap di bawah; tanpa section pinned, scroll-jacking, atau parallax yang terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 35) |
| 4 | Hover nav "Articles" | hover | Tidak ada perubahan terlihat di screenshot (tanpa underline, warna, atau perubahan background) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 35 — tidak ada perubahan terlihat) |
| 5 | Klik nav "Articles" navigasi ke halaman Writing | klik | Navigasi seketika ke https://soratakahashiplus.example ("Writing | Sora Takahashi Plus From Online", heading "Writing", list diawali "How to make a dropdown menu (without a JavaScript framework)") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 35) |
| 6 | Widget "Now Playing" Spotify berubah saat lagu diputar | auto | Widget menampilkan lagu yang sedang diputar; saat observasi menampilkan "No track playing right now…" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku saat lagu diputar tidak teramati |
| 7 | Preloader sebelum first paint | load | Tidak ada preloader text, logo, atau counter yang terlihat; tab terbuka sudah menampilkan homepage yang termuat; waktu sampai bisa dipakai tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku preloader sebelum first paint tidak bisa terlihat karena halaman sudah termuat |
| 8 | Jam on-page "11:15 AM" berdetak / diperbarui live | auto | Jam terbaca "11:15 AM" di tampilan berurutan; tidak teramati berubah | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah jam berdetak live tidak teramati |
| 9 | Scroll reveals (letter, about, works, articles) | scroll | Konten muncul halus saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 10 | Gargoyle melayang halus (float) | auto | Gargoyle melayang perlahan dan halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 11 | Hover state baris work dan kartu artikel | hover | Baris work dan kartu artikel berubah halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 12 | Strikethrough/highlight menganimasikan masuk di section About | scroll | Coretan/highlight pada teks menganimasikan masuk saat pembaca mencapai section About | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 13 | Accordion, modal, carousel, tab, atau kontrol video | klik | Tidak ada accordion, modal, carousel, tab, atau kontrol video yang ada/dites di halaman yang dikunjungi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: elemen/kontrol tersebut tidak ada atau tidak dites di halaman yang dikunjungi |
- State empty/loading/error/hover sistematis, filter/sort/search, pagination: TIDAK tercatat.
## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi antar-halaman.
Kontak: email hello@soratakahashiplus.example di footer.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Elemen paling berisiko di layar kecil: hero raksasa, marquee, grid FEATURED.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA di hero; tidak ada form, kolom pencarian, keranjang, checkout,
popup, modal, banner cookie, newsletter, video, audio player, peta, 3D (selain widget
Spotify), pengalih bahasa, toggle gelap/terang, testimonial. Tidak ada gargoyle, footer
border image, weather stamp, editor's letter, verse, Selected works, atau daftar Articles
di build — hanya di catatan Tole yang bertentangan (lihat §12). Tidak ada halaman Notes,
Micro, Case Studies, Now, RSS, Links pada pass ini. Rekomendasi audit format lama Tole
(tambah tautan email, "perbaiki" markup edit) SENGAJA tidak diterapkan.

## 12. YANG BELUM PASTI
- KONFLIK UTAMA — DUA VERSI SITUS: Tole (text fetch, 22 Nov 2026) = situs gelap/gothic
  satu halaman tanpa nav; Fase 0 (browser live, 22 Nov 2026, 21:20–21:34 WIB) = situs
  terang multi-page. Build mengikuti FASE 0. Perlu observasi ulang live untuk memastikan
  versi mana yang tampil saat ini; konten Tole disimpan lengkap di §7.10 spesifikasi.
- Semua hex: perkiraan visual; semua nama font: tidak dipublikasikan.
- Warna banner, posisi widget "Now Playing", kecepatan marquee, model interaksi carousel
  FEATURED, radius kartu, lebar maksimum container, URL Notes/Micro/Case Studies/Now/
  RSS/Links/ELSEWHERE: TIDAK tercatat.
- Apakah deskripsi GARDEN/META tampil di footer, apakah ada wordmark header, apakah banner
  tampil di halaman anak: TIDAK terverifikasi (replika memakai pendekatan yang ditandai).
- Judul artikel pertama versi Tole, isi lengkap surat About, isi section About, isi tiap
  artikel Writing, sisa blogroll, deskripsi/gambar/tanggal/tautan kartu FEATURED: TIDAK tercatat.
- Glyph emoji persis di copyright, judul halaman (title tag), perilaku header saat scroll,
  loader/preloader, layout tablet/mobile: belum terverifikasi.
- Widget "Now Playing": snapshot 22 Nov 2026, bukan live. Foto/gambar berhak cipta: tidak
  disalin mentah — pakai kartu hitam judul-saja, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Home: henry-desroches/index.html — banner → header/nav → hero → Now Playing → marquee → FEATURED (4 kartu) → footer.
- Writing: henry-desroches/writing.html — banner → header/nav → "WRITING" → TOC → bacaan unggulan → blogroll → footer.
- About: henry-desroches/about.html — banner (= heading) → surat (fragmen verbatim + penanda) → 8 section (heading + fragmen/penanda) → footer.
- Halaman Notes/Micro/Case Studies/Now/RSS/Links: TIDAK dibangun (isi tidak tercatat); tautan memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: kartu FEATURED memakai kartu hitam judul-saja tanpa gambar, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-henry-desroches-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-henry-desroches-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-henry-desroches-final.md` — file ini.
4. Replika hasil build: `henry-desroches/index.html`, `henry-desroches/writing.html`,
   `henry-desroches/about.html`.
- Revisi 23 Nov 2026 (observasi live batch 35, 23 Nov 2026): CACAT LIVE TERAMATI — footer situs asli secara harfiah menampilkan kode template yang tidak dievaluasi "`© ${new Date().getCurrentYear()}`" bukannya tahun (replika memakai "© 2026" sebagai pendekatan Fase 0). Jam on-page terbaca "11:15 AM" di tampilan berurutan (tidak teramati berubah); perilaku preloader sebelum first paint tidak teramati.
