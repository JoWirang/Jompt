# LAPORAN PERBEDAAN — Replika vs Situs Asli: Hearth & Mill East (hearthmilleast.example)
# URL: https://hearthmilleast.example
# JENIS SITUS: E-commerce (permainan kartu pesta) dengan lapisan editorial/stunt yang kuat
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:31 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 8 (8 Terverifikasi, 4 BELUM TERAMATI, 3 klaim lama tidak terverifikasi).
# Catatan: semua hex adalah PERKIRAAN VISUAL (tidak ada hex yang dipublikasikan live site).
# Nama font "Helvetica Neue" adalah THIRD-PARTY REPORTED (metadata filter galeri Godly),
# BUKAN dari kode live site.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/29-cards-against-humanity/cards-against-humanity/)
# terhadap dokumen spesifikasi Fase 2 (replika-cards-against-humanity-spesifikasi.md)
# dan kedua berkas sumber (prompt.md Tole + godly-fase-0-batch3-2026-11-22.md §8),
# termasuk parse HTML dan pengecekan string verbatim otomatis (rendered-text).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 17 KB), shop.html (All Products, 9 KB), about.html (About, 9 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): index.html 67/67 string kunci terkonfirmasi
  (banner Sant-O-Naise®, H1, ketiga press quote, pitch, how-it-works, "Buy the game." /
  "Steal the game.", ketiga kartu stunt, teks newsletter, 12 jawaban FAQ, header, footer
  lengkap); shop.html 12/12; about.html 14/14. Ke-12 jawaban FAQ penuh terkonfirmasi
  verbatim (satu temuan "MISSING" awal pada jawaban #3 ternyata artefak checker —
  spasi sebelum titik setelah tag `</a>` — teks mentah di HTML terverifikasi verbatim
  lewat grep).
- Cek negatif lolos: tidak ada harga retailer ($29.00) yang ditampilkan sebagai harga brand;
  tidak ada tombol beli karangan; tidak ada interaksi karangan format lama Tole
  (fade-in, hover invert, FAQ accordion, badge wobble) — 0 kemunculan.
- Yang paling merusak kemiripan: (1) konflik sumber soal latar homepage (Tole: putih;
  Fase 0: hitam) — build mengikuti Fase 0 tapi konflik belum terverifikasi ulang live;
  (2) pertanyaan FAQ tidak tercatat verbatim (~8 dari ~20 Q&A bahkan jawabannya tidak
  terekam); (3) semua foto/logo berhak cipta diganti stand-in; (4) harga produk tidak
  tercatat dari situs brand sehingga halaman Shop tanpa harga.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Latar | KONFLIK SUMBER: Fase 0 (browser live) mengamati homepage HITAM (gelap by design); catatan Tole (text fetch) menyatakan "White page, black text" | Homepage HITAM, mengikuti Fase 0 | Observasi ulang live (screenshot) dan tentukan latar sebenarnya; bila ternyata putih, balik palet replika | High |
| 2 | Homepage | Header/nav | KONFLIK SUMBER: Fase 0 mengamati header Shop / About / Cart (0) + dropdown Shop; catatan Tole menyatakan tidak ada nav bar konvensional | Header Shop / About / Cart (0) + dropdown, mengikuti Fase 0 | Verifikasi ulang live apakah header memang seperti itu (label, urutan, posisi) | High |
| 3 | Homepage | FAQ "Your dumb questions." | ~20 Q&A dengan pertanyaan + jawaban | 12 jawaban verbatim dengan penanda "[Question not recorded]" (pertanyaan tidak tercatat); ~8 Q&A tidak ada sama sekali | Observasi ulang FAQ live dan salin ke-~20 pertanyaan + jawaban yang hilang verbatim, lalu ganti penanda | High |
| 4 | Semua halaman | Foto/logo | Logo wordmark, logo pers (NPR/Bloomberg/TIME), foto produk, foto stunt, foto kolase About (berhak cipta) | Wordmark teks, nama outlet teks, ubin stand-in berlabel "[Stand-in image …]" | Tidak ada perbaikan tanpa gambar asli berlisensi — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai aset asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 5 | Shop / All Products | Produk & harga | Katalog produk live dengan harga (Fase 0: "produk $5 packs dsb.") | 4 kartu produk (Main Game, Family Edition, Ass Pack, Weed Pack) TANPA harga — penanda "[Price not recorded from the brand site]"; deskripsi Ass/Weed Pack juga penanda | Observasi ulang halaman Shop live: salin daftar produk lengkap + deskripsi + harga verbatim, lalu ganti penanda. Harga retailer (Main Game $29.00 dsb.) BUKAN harga brand — jangan dipakai sebagai harga brand | High |
| 6 | Homepage | Press quotes | Tiga kutipan + logo pers | Tiga kutipan + nama outlet teks (logo diganti teks) | Lihat item 4 (logo berhak cipta). KONFLIK SUMBER: Tole hanya mencatat NPR + Bloomberg; Fase 0 menambahkan TIME "Hysterical." — verifikasi ulang live apakah TIME memang tampil | Medium |
| 7 | Homepage | Kartu putih/hitam tersebar | Kartu putih/hitam yang bisa diklik tersebar di homepage (Fase 0) | Motif kartu hanya pada kartu produk/stunt/quote yang tercatat; kartu tersebar lain tidak dibangun | Observasi ulang homepage: catat kartu tersebar mana saja, isi teksnya, dan tautan ke mana; bangun sesuai catatan | Medium |
| 8 | Homepage | "Buy the game." carousel | Carousel produk (Family Edition, Ass Pack, Weed Pack) | Baris kartu yang bisa di-scroll horizontal; kontrol carousel (panah/dot/hitungan) tidak dibangun | Amati kontrol carousel live; bangun bila terverifikasi | Medium |
| 9 | Homepage, Shop, About | Tautan | Tautan ke webstore, PDF download, official rules, Hearth & Mill East Lab, Pretend You're Xyzzy, Your Dumb Jokes, kategori Shop, halaman legal | Semua tautan memakai href "#" (target URL tidak tercatat) | Catat URL target tiap tautan dari live site; pasang href yang benar | Medium |
| 10 | Homepage | Newsletter + footer Email List | Kolom input email + tombol submit (label tidak tercatat) | Input email + tombol berlabel "[button label not recorded]"; submit dicegah (tidak mengirim) | Observasi ulang: catat label tombol submit + perilaku setelah submit (pesan sukses/error) | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#000000, #FFFFFF, #E30613) adalah PERKIRAAN VISUAL; font Helvetica Neue adalah THIRD-PARTY REPORTED (metadata galeri Godly) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan/third-party memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Homepage | "Steal the game." | Tautan "Download Files" ke PDF + printing instructions | Tautan "Download Files" memakai href "#" (file PDF tidak disertakan) | Catat URL file PDF dari live site; tautkan file yang sesuai (perhatikan lisensi) | Medium |
| 13 | About | Kolase | Kolase yang bisa diklik (7 item bernama + "dsb.") | 7 ubin bernama + penanda "[Additional collage items not recorded]" | Observasi ulang kolase: catat semua item + target tiap ubin | Medium |
| 14 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: kartu ditumpuk, font mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 16 | Homepage | "Buy the game." | TIDAK ADA tombol beli di homepage (hanya heading + carousel; pembelian lewat webstore) | TIDAK ADA tombol beli — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH tombol "Buy the game — $29.00" sebagai "fix" audit. Aturan Moy melarang menambah elemen, dan $29.00 adalah harga retailer, bukan harga situs brand — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol | — |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Banner merah: "Sant-O-Naise® is here! Our jolly red egg-noggy spread with 30 cards submerged in every jar!"
- Header: Shop (dropdown: "A party game for horrible people." + "Buy Stuff", ubin All Products, Expansions, Twists), About, Cart (0).
- Hero: H1 "Hearth & Mill East" + tiga press quote ("Bad." — NPR; "Stupid." — Bloomberg; "Hysterical." — TIME).
- Pitch verbatim lengkap + paragraf how-it-works verbatim.
- "Buy the game.": Family Edition "Play CAH with your kids.", Ass Pack, Weed Pack.
- "Steal the game.": kedua paragraf verbatim + badge "Free! Download now!" + "Download Files".
- "Stuff we've done.": ketiga kartu stunt dengan judul + baris verbatim.
- Newsletter homepage verbatim (dengan kolom input di posisi "..." seperti tercantum Fase 0).
- FAQ: heading "Your dumb questions." + 12 jawaban verbatim, SEMUA jawaban tampil sekaligus dipisah horizontal rules (BUKAN accordion — sesuai observasi fetch, bukan instruksi karangan format lama).
- Footer: kolom Shop / Info / Find Us / Email List lengkap + legal (Terms of Use, Privacy Policy, Submission Terms, Cookie Preferences) + "©2026 Hearth & Mill East LLC" + region "Indonesia".
- About: H1 + P1–P3 verbatim + quote "Excrement." — BoardGameGeek user + 7 item kolase bernama.
- Tema hitam by design (mengikuti Fase 0); tidak ada toggle terang/gelap; tidak ada video/audio/peta/3D; tidak ada halaman login/akun; tidak ada popup/modal/banner cookie.
- Perbaikan audit format lama Tole (tambah tombol beli $29, tambah footer nav, FAQ accordion, hover invert, fade-in, badge wobble) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15 (latar homepage, header, pertanyaan FAQ, katalog+harga Shop, logo pers, kartu tersebar, kontrol carousel, target tautan, label tombol newsletter, file PDF, item kolase, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada (tidak ada halaman login); webstore/keranjang/checkout: isi tidak teramati, tidak dibangun — hanya "Cart (0)" di header yang direplikasi.
- Data live: harga/stok webstore hanya bisa jadi snapshot saat observasi; harga retailer yang tercatat di catatan Tole (Main Game $29.00, Sant-O-Naise $12.99, Nasty Bundle $20.00, Super Box $19.99, Family Edition $29.00, Ultimate Expansion $129.00) adalah snapshot 22 Nov 2026 dari Target/Amazon, BUKAN harga situs brand, dan sengaja tidak ditampilkan sebagai harga brand.
- Foto/gambar/logo berhak cipta tidak disalin mentah — replika memakai wordmark teks, nama outlet teks, dan ubin stand-in berlabel, dan mencatatnya sebagai perbedaan (item 4).
- Hex adalah perkiraan visual dan font Helvetica Neue adalah third-party reported (metadata galeri Godly) — bukan nilai dari stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Profanity dalam copy asli disalin verbatim sesuai aturan Moy (tidak disensor/dihaluskan), karena itu bagian dari konten asli yang direplikasi.
