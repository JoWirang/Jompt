# LAPORAN PERBEDAAN — Replika vs Situs Asli: Northbound 77 (northbound77.example)
# URL: https://northbound77.example
# JENIS SITUS: E-commerce / product landing page (single-product, mesin tik pintar edisi spesial Northbound 77)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:30 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan galeri atau situsnya.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/08-freewrite-valentine/freewrite-valentine/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-freewrite-valentine-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + lapa-fase-0-batch1-2026-11-22.md), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text, komentar HTML dikecualikan).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 8 (4 Terverifikasi, 2 BELUM TERAMATI, 4 klaim lama tidak terverifikasi).

## Ringkasan
- File replika: freewrite-valentine/index.html (satu halaman, ~15 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html — H1 "Northbound 77™", "Northbound 77 Special Edition", "Order now",
  "A love letter to writing.", paragraf pembuka lengkap, "No browsers, no apps, no
  notifications. No AI, and no autocorrect. Just you and your thoughts — and", ketiga
  baris manifesto, "A modern sonnet." + "2025" + ketiga paragraf copy, "Ode to a classic."
  + "1969" + kedua paragraf copy + "Ettore Sottsass", kutipan Adam Leeb TERPOTONG
  ("…That's exactly why…"), "Adam Leeb" / "Founder & CEO of Astrohaus", seluruh nilai
  spesifikasi Device/Case/Strap (termasuk "11.7” x 9.3” x 2.8”", "4.0 lbs (1.8 kg)",
  "298mm x 237mm x 70mm", "62\" x 2\"", "Northbound 77 jacquard"), "Follow your passion.",
  dan baris penutup TERPOTONG ("…offline, distraction-free, and in…").
- Cek negatif lolos (rendered text, 0×): kelanjutan kutipan "Red drips with emotion"
  TIDAK dilengkapi; klausa "automatic cloud backup" TIDAK ditambahkan; tidak ada
  <nav> / <footer>; tidak ada harga/tanda "$"; tidak ada tombol buy/pre-order tambahan;
  tidak ada halaman tambahan (hanya index.html).
- Yang paling merusak kemiripan: (1) semua fotografi produk diganti stand-in berlabel
  (foto berhak cipta tidak bisa disalin mentah); (2) enam konflik Tole-vs-Fase 0 yang
  belum bisa diputus tanpa observasi ulang live — build mengikuti Fase 0; (3) posisi
  persis tombol "Order now" dan isi section "Follow your passion." tidak tercatat.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Halaman tunggal | Semua section — foto | Fotografi produk asli (angle view, bird's-eye, close-up keyboard/case, flat lay what's-included, Northbound 77 Girl lifestyle, Olivetti 1969, portrait Adam Leeb) — 12 gambar per text fetch | Stand-in blok berlabel deskriptif (gelap/krem + teks deskripsi + titik oranye kecil) — bukan foto | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — fotografi produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Halaman tunggal | Hero — H1 | H1 live (per Fase 0): "Northbound 77™", subhead "Northbound 77 Special Edition" | Sama — H1 "Northbound 77™", subhead "Northbound 77 Special Edition"; "A love letter to writing." ditempatkan sebagai judul section berikutnya | KONFLIK SUMBER: catatan Tole menempatkan "A love letter to writing." sebagai headline hero. Observasi ulang live dan pastikan posisi "A love letter to writing." (hero vs section) serta apakah "Northbound 77™" tampil sebagai H1 visual | High |
| 3 | Halaman tunggal | Kutipan founder | Kutipan live — TERPOTONG atau lengkap belum bisa diputus (lihat §12 spesifikasi) | Kutipan TERPOTONG: "Modern designers are afraid of red. It's too bold, too opinionated, too personal. That's exactly why…" | KONFLIK SUMBER: catatan Tole memuat kelanjutan "…That's exactly why I love it. Red drips with emotion." Observasi ulang live; bila kutipan memang lengkap di live site, lengkapi; bila memang terpotong, biarkan | High |
| 4 | Halaman tunggal | Hero — copy | Kalimat manifesto — kelanjutan "automatic cloud backup" belum bisa diputus | Kalimat berakhir di "Just you and your thoughts — and", lalu tiga baris manifesto (mengikuti Fase 0) | KONFLIK SUMBER: catatan Tole memuat "…and automatic cloud backup, so you can access your drafts from anywhere." Observasi ulang live; bila klausa itu ada, tambahkan verbatim | High |
| 5 | Halaman tunggal | Hero — tombol | Tombol "Order now" (Fase 0); posisi persis, harga, tujuan tautan tidak tercatat | Tombol "Order now" di hero (posisi = pendekatan), href="#" | KONFLIK SUMBER: catatan Tole menyatakan tidak ada tombol buy di fetched text. Observasi ulang live: catat posisi persis tombol, harga (bila ada), dan tujuan tautan; pindahkan tombol bila salah tempat | High |
| 6 | Halaman tunggal | "Follow your passion." | Section "Follow your passion." ada (Fase 0); isinya tidak tercatat | Hanya judul + penanda "[Body copy of this section was not recorded…]" — isi tidak dibangun | Observasi ulang live dan salin isi section verbatim, lalu ganti penanda | High |
| 7 | Halaman tunggal | Penutup | Baris penutup — kelanjutan setelah "and in…" tidak tercatat (terpotong di ekstraksi Fase 0) | Baris TERPOTONG: "Join thousands of romantics returning to the way we used to write: offline, distraction-free, and in…" | Observasi ulang live dan salin kelanjutan baris penutup verbatim; bila memang terpotong di live site, biarkan | Medium |
| 8 | Halaman tunggal | Header/nav, footer | TIDAK ADA nav dan TIDAK ADA footer (Fase 0) | TIDAK ADA nav/footer — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole menyuruh membangun header minimal (wordmark + buy button) dan footer minimal. Aturan Moy melarang menambah elemen yang tidak terverifikasi — replika mengikuti Fase 0, bukan generation prompt. Bukan bug; jangan "diperbaiki" dengan menambah header/footer | — |
| 9 | Halaman tunggal | Hero, setelah spesifikasi — CTA | TIDAK ADA tombol buy/pre-order tambahan selain "Order now" yang terverifikasi; TIDAK ADA harga | TIDAK ADA tombol tambahan dan TIDAK ADA harga — SAMA dengan yang terverifikasi | PENYIMPANGAN SADAR dari generation prompt Tole: audit Tole merekomendasikan MENAMBAH tombol buy/pre-order di hero dan setelah spesifikasi sebagai "fix". Aturan Moy melarang menambah elemen — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol/harga | — |
| 10 | Halaman tunggal | Spesifikasi | Baris "Writing Canvas, 121mm x 68mm, Console, 113mm x 18mm" tercatat sebagai satu baris (Tole) | Dipisah menjadi dua baris label (Writing Canvas / Console) dengan nilai yang sama persis | Verifikasi pemisahan ini di live site (apakah satu baris atau dua baris label); samakan bila berbeda. Nilai tidak berubah | Low |
| 11 | Halaman tunggal | Semua section | Palet dan font situs asli | Hex (#C8102E, #1A1A1A, #FF6B1A, #F7F2EA) adalah PERKIRAAN VISUAL; font = Georgia serif + sans sistem (nama font tidak dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Halaman tunggal | Semua section | Animasi scroll/hover live | Replika statis — animasi TIDAK dibangun | Animasi di generation prompt Tole (fade-and-rise, parallax hero, manifesto satu per satu, year label scale, quotation mark "draw in", hover highlight baris tabel) TIDAK TERAMATI di live site — itu karangan format lama. Observasi ulang live: bila animasi memang ada dan teramati, bangun sesuai observasi; bila tidak ada, biarkan statis | Medium |
| 13 | Halaman tunggal | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query 640px: galeri 1 kolom, padding mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Halaman tunggal | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU halaman saja, tanpa nav, tanpa footer, tanpa halaman anak.
- Hero: H1 "Northbound 77™" + subhead "Northbound 77 Special Edition" + tombol "Order now".
- "A love letter to writing.": paragraf pembuka lengkap + "No browsers, no apps, no notifications. No AI, and no autocorrect. Just you and your thoughts — and" + tiga baris manifesto verbatim.
- "A modern sonnet." (2025): ketiga paragraf copy verbatim.
- "Ode to a classic." (1969): kedua paragraf copy verbatim + "Ettore Sottsass".
- Kutipan founder: teks terpotong persis seperti tercatat di Fase 0 + atribusi "Adam Leeb" / "Founder & CEO of Astrohaus" + tanda kutip dekoratif besar.
- Spesifikasi: seluruh nilai Device/Case/Strap verbatim (ukuran inchi/mm, berat, Wi-Fi, power, material).
- "Follow your passion.": judul verbatim.
- Penutup: baris "Join thousands of romantics…" terpotong persis seperti tercatat.
- Tema merah tebal, tipe putih, Inggris saja; tanpa toggle; tanpa video/audio/peta/3D.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga, form, kolom pencarian, keranjang/checkout, popup, modal, banner cookie, newsletter, halaman anak, login.
- Penyimpangan sadar dari generation prompt Tole (tambah header, tambah footer, tambah tombol buy/pre-order, tambah diagram dimensi, animasi karangan) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 10, 12, 13 (posisi "A love letter to writing.", kelengkapan kutipan, klausa cloud backup, posisi/tujuan "Order now", isi "Follow your passion.", kelanjutan baris penutup, pemisahan baris Writing Canvas/Console, animasi, layout tablet/mobile).

## Batasan yang jujur
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in berlabel deskriptif, dan mencatatnya sebagai perbedaan (item 1).
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Hex dan nama font adalah perkiraan visual / tidak dipublikasikan — bukan nilai dari stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Enam konflik Tole-vs-Fase 0 diselesaikan mengikuti Fase 0 (observasi browser live, paling baru) dan dicatat di §12 spesifikasi — keputusan ini bisa berubah bila observasi ulang live membuktikan sebaliknya.
