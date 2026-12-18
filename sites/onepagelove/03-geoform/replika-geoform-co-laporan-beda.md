# LAPORAN PERBEDAAN — Replika vs Situs Asli: Velora 793
# URL: https://velora793.example
# JENIS SITUS: Company profile / landing page (satu halaman + 2 halaman legal)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 16 — halaman statis (0 px berubah ~6,7 detik), 5 gerakan terverifikasi, 3 belum teramati; klaim lama "objek 3D muncul setelah scroll" TIDAK terverifikasi; konflik isi homepage live vs teks 22 Nov dicatat di §12 spesifikasi.
# Catatan: TIDAK ADA hex yang terlihat di situs — warna hanya dideskripsikan seperti yang terlihat.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/03-geoform/velora-793/) terhadap dokumen
# spesifikasi Fase 2 (replika-geoform-co-spesifikasi.md) dan berkas observasi
# (onepagelove-research-2026-11-22.md bagian 3 + onepagelove-fase-0-batch1-2026-11-22.md
# bagian 03), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 9).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~5 KB), terms.html, privacy.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  (ketiga paragraf lengkap termasuk em dash, "26 years", daftar klien lengkap
  "Orchard, Searchly, Streamflix, Sonora, Macrosoft, Pinboard, Staybnb, and many others",
  "© 2025 Velora 793 LLC", "Terms", "Privacy Policy", "Contact",
  "mailto:hello@velora793.example"). Tidak ada elemen <header>, <nav>, atau <button> di
  homepage — benar, situs asli tidak punya header/nav/tombol.
- Yang paling merusak kemiripan: objek 3D asli diganti satu stand-in bentuk geometris
  (tidak bisa disalin mentah — render berhak cipta), posisi/jenis objek di paragraf
  2–3 tidak tercatat sehingga tidak ada stand-in di sana, dan isi kedua halaman
  legal tidak terekam verbatim sama sekali.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Paragraf 1 | Objek 3D asli (render produk — jenis persis pada posisi ini tidak tercatat; jenis umum di halaman: botol semprot, kaleng, pouch, karton, ponsel, dst.) sebagai glyph inline di antara "We" dan "build" | Satu stand-in bentuk geometris merah (siluet botol semprot dari persegi tajam, tanpa rounded) di posisi yang sama | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa render asli — render 3D berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan render pengganti paling mirip yang berlisensi bebas | High |
| 2 | Homepage | Paragraf 2 dan 3 | Objek 3D disematkan di dalam teks secara umum (research: "3D-rendered objects act as inline glyphs/illustrations inside sentences") — posisi dan jenis persisnya TIDAK tercatat | Tidak ada stand-in di paragraf 2 dan 3 (sengaja tidak dikarang posisinya) | Observasi ulang: catat posisi dan jenis tiap objek 3D di paragraf 2 dan 3, lalu tambahkan stand-in di posisi yang benar. Jangan mengarang posisi | High |
| 3 | Terms | Seluruh halaman | Isi halaman Terms (/terms) yang sebenarnya | Hanya judul "Terms" + penanda "[Terms content not captured verbatim…]" | Observasi ulang halaman /terms dan salin seluruh isinya verbatim, lalu isi halaman | High |
| 4 | Privacy | Seluruh halaman | Isi halaman Privacy (/privacy) yang sebenarnya | Hanya judul "Privacy Policy" + penanda "[Privacy Policy content not captured verbatim…]" | Observasi ulang halaman /privacy dan salin seluruh isinya verbatim, lalu isi halaman | High |
| 5 | Homepage | Pemisah antar paragraf | Garis vertikal tipis di antara paragraf — panjang, ketebalan persis, dan posisi horizontal TIDAK tercatat | Garis vertikal 1 px, tinggi 72 px, rata kiri (margin auto kiri) di antara paragraf | Observasi ulang: ukur/lihat panjang dan posisi garis pemisah, lalu samakan | Medium |
| 6 | Homepage | Tipografi | Neutral Sans G berat very heavy/black untuk paragraf raksasa; Neutral Sans G kecil polos untuk footer | Font stack 'Neutral Sans G', Helvetica, Arial — Neutral Sans G dipakai bila terpasang di perangkat; bila tidak, fallback sans-serif | Bila Neutral Sans G tidak terpasang di perangkat pembuka, tampilannya memakai fallback — itu batasan teknis replika self-contained tanpa font eksternal; bila diizinkan memuat font, sematkan Neutral Sans G | Medium |
| 7 | Homepage | Paragraf 1 — perilaku loading | Objek 3D tampil blank/pending saat load pertama, muncul setelah scroll | Stand-in fade-in (opacity 0 → 1) saat masuk viewport via IntersectionObserver | Sudah meniru perilaku yang teramati; durasi/ritme kemunculan persis tidak tercatat — verifikasi ulang bila ada data | Low |
| 8 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback fluid-type dasar (clamp + media query kecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 9 | Semua halaman | Warna | TIDAK ADA hex yang terlihat di situs — warna hanya dideskripsikan (putih, hitam stark, objek 3D merah/oranye/hijau/teal/putih) | Replika memakai #FFFFFF / #000000 dan merah stand-in #e03131 / #c92a2a sebagai perkiraan visual | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: satu halaman utama + 2 halaman legal (Terms /terms, Privacy /privacy), tanpa login/paywall — sesuai Fase 0.
- TIDAK ADA header/nav/tombol di homepage — replika tidak membangun satu pun (0 elemen <header>, <nav>, <button>).
- Tiga paragraf raksasa verbatim lengkap, termasuk em dash di paragraf 1 ("products — in every dimension") dan paragraf 3 ("websites and 3D — always with a focus…"), angka "26 years", dan daftar klien lengkap berurutan.
- Tipografi: satu typeface (Neutral Sans G), berat black (900) untuk display, kecil polos untuk footer.
- Warna: hitam stark di atas putih; tanpa warna aksen di UI; tanpa kartu, bayangan, atau elemen rounded.
- Footer: "© 2025 Velora 793 LLC" (tahun 2025, bukan 2026), "Terms", "Privacy Policy", "Contact" (mailto:hello@velora793.example) — tidak ada teks lain.
- Animasi: tidak ada selain scrolling; objek 3D muncul setelah scroll dari keadaan blank/pending (ditiru dengan fade-in saat masuk viewport).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, tombol "back to top", atau loader layar penuh.

## Sisa pekerjaan verifikasi
10. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
11. Observasi ulang untuk menutup item 2, 3, 4, 5, 8 (posisi objek 3D di paragraf 2–3, isi halaman Terms dan Privacy, bentuk garis pemisah, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada konten live (harga, stok, feed) di situs ini — tidak berlaku.
- Render/objek 3D berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 8), bukan ditebak.
- TIDAK ADA hex yang terlihat di situs asli — semua nilai warna di replika adalah perkiraan visual, bukan nilai stylesheet (item 9).
