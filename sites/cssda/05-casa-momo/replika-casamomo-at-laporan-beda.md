# LAPORAN PERBEDAAN — Replika vs Situs Asli: Rivulet Ceramics Co
# URL: https://rivuletceramicsco.example
# JENIS SITUS: Company profile / landing page dengan booking (apartemen butik di Graz, Austria)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A dibangun ulang dari inspeksi live 23 Nov (5 gerakan Terverifikasi, 1 TIDAK terverifikasi, 6 BELUM TERAMATI); preloader, brightening kata-per-kata intro, dan hover pill "Apartment Details ↗" terverifikasi; klaim scroll-reveal kata-per-kata pada cerita host TIDAK terverifikasi (brightening teramati pada kalimat intro, bukan host); grid live dua kolom vs replika 3 kolom; statistik ulasan live "1,221" dengan koma + skor 5.00/5.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/05-casa-momo/casamomo-at/) terhadap dokumen spesifikasi
# Fase 2 (replika-casamomo-at-spesifikasi.md) dan berkas sumbernya
# (cssda-research-2026-11-22.md §5 dan cssda-fase-0-batch1-2026-11-22.md §05),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 14.620 byte), apartments.html (7.282 byte), boutique-1.html (5.965 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Between quiet minimalism and warm coziness", kesembilan nama apartemen beserta
  ukuran/tamu persis "60m² / 3" dst., "Book Now ↗", "Hi, I'm Moritz", "Book Your Stay",
  "A little vintage, a little soul", "Recent Reviews", "1221", "9.8/10", "Booking.com",
  "4.91", "Airbnb", "hello@rivuletceramicsco.example", "+43 664 1999605", "© 2026 Rivulet Ceramics Co",
  "Made by Nexene").
- Yang paling merusak kemiripan: sebagian besar isi halaman TIDAK terekam verbatim dalam
  catatan observasi (teks cerita host, isi 6 ulasan, deskripsi Philosophy, detail Locations,
  isi halaman detail apartemen), sehingga replika menampilkan marker "[…not captured…]"
  di tempat-tempat itu; film hero dan foto apartemen diganti stand-in gradien.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Film pendek asli (mobil biru vintage, sepasang kekasih), frame awal nyaris-hitam adalah pembuka film | Stand-in gradien gelap (radial warm glow + linear gelap) tanpa gambar film | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa film asli — film berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan frame/film pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Cerita host | Blok teks "Hi, I'm Moritz" kata-per-kata (scroll-reveal) dengan isi cerita lengkap | Hanya judul "Hi, I'm Moritz" (reveal kata-per-kata berfungsi) + marker "[Host story text not captured verbatim…]" | Observasi ulang section host dan salin isi cerita verbatim, lalu ganti marker | High |
| 3 | Homepage | Recent Reviews | 6 ulasan lengkap (teks, nama, tanggal, skor per ulasan) | 6 kartu berisi marker "[Review N of 6 — text not captured verbatim.]" | Observasi ulang keenam ulasan dan salin verbatim (teks + nama + tanggal + skor), lalu isi kartu | High |
| 4 | Homepage | Philosophy | Deskripsi di bawah 1 Design / 2 Warmth / 3 Vintage | Hanya nomor + judul + marker "[Description not captured verbatim.]" per item; frasa "A little vintage, a little soul" tampil | Observasi ulang dan salin deskripsi tiap nomor verbatim, serta pastikan posisi frasa "A little vintage, a little soul" (judul section vs deskripsi nomor 3) | High |
| 5 | Detail apartemen | Boutique N°1 (seluruh halaman) | Deskripsi, foto, fasilitas, harga, panel booking | Hanya nama "Boutique N°1", "60m² / 3", stand-in foto, dan marker untuk deskripsi/fasilitas/panel booking | Observasi ulang halaman detail Boutique N°1 dan salin isinya verbatim, lalu isi halaman | High |
| 6 | Homepage + Apartments | Grid apartemen | Tag "Free Parking" di sebagian besar kartu | Tag TIDAK ditampilkan di kartu mana pun — penugasan per kartu tidak terekam, jadi sengaja tidak ditebak | Observasi ulang grid dan catat kartu mana saja yang membawa tag "Free Parking", lalu tambahkan tag hanya pada kartu-kartu itu | Medium |
| 7 | Homepage | Intro | "Between quiet minimalism and warm coziness" + teks isi | Judul tampil; teks isi berupa marker "[Intro text not captured verbatim…]" | Observasi ulang dan salin teks isi intro verbatim | Medium |
| 8 | Homepage | Locations | Section Locations (old town Graz) dengan judul dan isi | Judul "Locations" + "Old town Graz" + marker; wording judul persis belum terverifikasi | Observasi ulang: salin judul persis dan isi section Locations verbatim | Medium |
| 9 | Homepage | Book Your Stay | CTA "Book Your Stay" dengan isi/tombol/tautan | Hanya judul + marker; tidak ada tombol (tidak ditambahkan karena tidak terekam) | Observasi ulang: catat isi, tombol, dan tujuan tautan section ini | Medium |
| 10 | Homepage | Panel ketersediaan | Panel tanggal/tamu dalam halaman (dinamis) | Panel Check-in / Check-out / Guests + tombol "Book Now ↗"; posisi (di bawah hero) dan label field adalah rekonstruksi — label persis tidak terekam | Observasi ulang: catat posisi, label, placeholder, dan perilaku panel persis; samakan | Medium |
| 11 | Semua halaman | Header — About / Contact / Book Now | Item nav About, Contact, Book Now dengan URL tujuan | Tautan href="#" (placeholder) — URL tidak diverifikasi satu per satu | Verifikasi URL tiap item nav dan ganti "#" dengan URL asli | Medium |
| 12 | Semua halaman | Footer — Menu / Socials / legal | Kolom Menu, Socials, Contact lengkap; Imprint, Terms, Privacy | Menu berisi Apartments/About/Contact/Book Now; Socials hanya marker; Imprint/Terms/Privacy href="#"; email/telepon tampil sebagai teks biasa (href mailto:/tel: tidak diverifikasi) | Observasi ulang footer: salin isi tiap kolom verbatim, verifikasi href mailto:/tel: dan URL legal, lalu lengkapi | Medium |
| 13 | Homepage | Hero — teks lain | (Tidak ada teks lain yang terekam) | Hanya "Rivulet Ceramics Co" + band hijau-zaitun | Observasi ulang hero: pastikan tidak ada sub-teks/tombol/statistik yang terlewat; bila ada, tambahkan | Medium |
| 14 | Homepage | Header — perilaku scroll | Perilaku saat scroll tidak terekam | Header pill fixed di atas (tetap terlihat saat scroll) — ASUMSI, bukan hasil observasi | Amati header saat scroll di situs asli; samakan (fixed vs absolute, menyusut vs tetap) | Medium |
| 15 | Semua halaman | Foto apartemen | Foto asli tiap apartemen (tone kayu hangat) | Stand-in gradien kayu/olive yang sama untuk semua kartu | Ganti stand-in dengan foto pengganti paling mirip per apartemen (berlisensi bebas) dan catat tetap sebagai perbedaan; gunakan mockup atau gambar generated sebagai pengganti foto
| 16 | Homepage | Grid — format meta | Format persis ukuran/tamu di kartu (pemisah, ikon, kata "guests") tidak terekam | Ditampilkan sebagai "60m² / 3" dst. (sesuai format yang tercatat di research) | Verifikasi format persis di kartu asli dan samakan | Low |
| 17 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: grid 2 lalu 1 kolom, nav tengah disembunyikan di ≤600 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 18 | Semua halaman | Tipografi | Serif elegan kontras tinggi + sans kecil bersih; tidak ada nama font yang dipublikasikan | Font sistem (Georgia/Times serif + Helvetica/Arial sans) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 19 | Semua halaman | Warna | Hex adalah perkiraan visual dari catatan | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 20 | Homepage | Grid — jumlah kolom | Jumlah kolom grid tidak terekam | Grid 3 kolom di desktop | Verifikasi jumlah kolom di situs asli dan samakan | Low |
| 21 | Homepage | Hero — kontrol film | Kontrol video (play/pause/mute) tidak terekam | Tidak ada kontrol video di replika | Verifikasi apakah ada kontrol film; bila ada, tambahkan | Low |
| 22 | Semua halaman | Hover / animasi lain | Animasi hover/masuk section/angka dan state komponen tidak terekam | Hanya reveal kata-per-kata "Hi, I'm Moritz" (teramati) + hover sederhana pada tautan/tombol | Amati hover dan animasi tiap komponen; samakan bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: pill nav gelap transparan — logo "Rivulet Ceramics Co" kiri, "APARTMENTS" / "ABOUT" / "CONTACT" tengah, tombol membulat cream "Book Now ↗" kanan.
- Hero: "Rivulet Ceramics Co" serif elegan cream kontras tinggi (letterspacing lebar) di atas band hijau-zaitun gelap; frame awal gelap adalah stand-in film, bukan kegagalan.
- Intro: "Between quiet minimalism and warm coziness" verbatim.
- Grid apartemen: kesembilan listing dengan nama, ukuran, dan tamu persis ("Boutique N°1 60m²/3", "Boutique N°2 45m²/3", "Boutique N°3 120m²/6", "Boutique N°4 45m²/4", "Loft N°1 45m²/4", "Loft N°2 60m²/4", "Loft N°3 80m²/5", "Garden N°1 40m²/3", "Urban N°1 40m²/2"), tiap kartu dengan CTA "Book Now ↗".
- Cerita host: judul "Hi, I'm Moritz" dengan reveal kata-per-kata saat scroll (bukan teks statis, bukan scramble yang dibekukan).
- CTA: "Book Your Stay".
- Philosophy: penomoran 1 Design / 2 Warmth / 3 Vintage + frasa "A little vintage, a little soul".
- Recent Reviews: judul + 6 kartu ulasan + statistik "1221 verified reviews", "9.8/10 on Booking.com", "4.91 on Airbnb".
- Locations: section Locations (old town Graz).
- Footer: kolom Menu / Socials / Contact, "hello@rivuletceramicsco.example", "+43 664 1999605", "© 2026 Rivulet Ceramics Co", "Made by Nexene", tautan Imprint / Terms / Privacy.
- Arsitektur multi-page dipertahankan: Home + Apartments (/apartments, terverifikasi) + satu halaman detail apartemen — bukan satu halaman panjang.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga live, toggle gelap/terang, pengalih bahasa, video lain, audio, peta, 3D, login/paywall, popup, banner cookie, atau newsletter yang ditambahkan.

## Sisa pekerjaan verifikasi
23. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
24. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (isi host, ulasan, Philosophy, detail apartemen, tag Free Parking per kartu, intro, Locations, CTA, panel ketersediaan, URL nav/footer).
25. Verifikasi konflik catatan: berkas Fase 0 menulis "tanpa video, audio, peta, atau 3D yang diamati" sementara research mencatat hero adalah film pendek — spesifikasi mengikuti research (ada film hero). Konfirmasi di situs asli bahwa tidak ada video/audio/peta/3D lain.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: panel ketersediaan adalah dinamis di situs asli; di replika dibangun sebagai panel statis (field tanggal/tamu tanpa backend) — nilainya placeholder, bukan live.
- Foto/film berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 1, 15).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 17), bukan ditebak.
- Sebagian besar teks isi tidak terekam dalam catatan observasi yang menjadi sumber pass ini; replika memakai marker eksplisit di tempat-tempat itu (item 2–5, 7–9) daripada mengarang teks.
