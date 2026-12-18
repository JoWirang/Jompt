# LAPORAN PERBEDAAN — Replika vs Situs Asli: Kestrel Studio Press
# URL: https://kestrelstudiopress.example
# JENIS SITUS: Company profile / portfolio (perusahaan produksi foto)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 20 (5 gerakan terdokumentasi, 5 belum teramati — 2 klaim lama TIDAK terverifikasi: susun ulang kolase saat scroll dan animasi otomatis the gallery; isi /projects kini terverifikasi sebagai tabel per tahun).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/gallery/18-snog-productions/kestrelstudiopress-com/) terhadap
# dokumen spesifikasi Fase 2 (replika-kestrelstudiopress-com-spesifikasi.md) dan berkas
# observasi (design-prompts/gallery-research-2-2026-11-22.md Section 7 dan
# replika-website/gallery-fase-0-batch2-2026-11-22.md Section 18), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 11). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage kolase), projects.html (daftar proyek), about.html (shell About)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html /
  projects.html ("Kestrel Studio Press", "PROJECTS", "ABOUT", "SEE MORE", "THE PALE ORCHID",
  "FRIENDLY - ORCHARD TV", "SEXIEST MAN ALIVE", "BREWHOUSE SUMMER", "VOLKOV SOURCED",
  "AMERICAN LEDGER", "BREWHOUSE", "BREWHOUSE REWARDS", "FOLKS MAGAZINE SEXIEST MAN ALIVE").
- Yang paling merusak kemiripan: foto editorial asli diganti stand-in blok warna/gradien
  (tidak bisa disalin mentah — berhak cipta), dan isi halaman PROJECTS dan ABOUT tidak
  pernah diamati live (tautan tidak diklik), sehingga kedua halaman itu dibangun dari
  daftar judul dan satu fakta perusahaan saja.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Kolase full-screen | Foto editorial asli: wanita berambut gelap/atasan merah; dua model; beach/pool; Glowball Sphere a desert city malam; meja kuning croissant + kartu ungu; poster THE PALE ORCHID (scooter teal); FRIENDLY - ORCHARD TV (two lead actors); sampul Folks (SEXIEST MAN ALIVE) | Semua foto diganti stand-in blok warna/gradien dengan caption yang menyebut isi foto | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Kolase — posisi/rotasi foto | Posisi, rotasi, ukuran, dan urutan tumpuk tiap foto seperti di situs live (tidak tercatat dengan angka/derajat di observasi) | Posisi/rotasi perkiraan (miring −7° s.d. +6°, tumpang tindih, di atas/di sekitar wordmark) | Observasi ulang dengan pengukuran posisi tiap foto, lalu samakan posisi, rotasi, ukuran, dan z-order | High |
| 3 | Homepage | Hover title — pemetaan judul-ke-foto | Pemetaan judul ke foto yang sebenarnya (hanya 3 yang terkonfirmasi: poster Pale Orchid → "THE PALE ORCHID"; foto Friendly → "FRIENDLY - ORCHARD TV"; sampul Folks → "FOLKS MAGAZINE SEXIEST MAN ALIVE") | Lima judul sisanya dipasangkan ke lima foto sisanya dalam urutan catatan sebagai placeholder (Sphere → "BREWHOUSE"; meja kuning → "BREWHOUSE SUMMER"; beach/pool → "VOLKOV SOURCED"; wanita/atasan merah → "AMERICAN LEDGER"; dua model → "BREWHOUSE REWARDS") | Observasi ulang: hover tiap foto dan catat judul yang muncul, lalu ganti pemetaan placeholder dengan yang benar. Jangan anggap pemetaan replika terverifikasi | High |
| 4 | PROJECTS | Seluruh halaman | Isi halaman /projects yang sebenarnya (tidak diamati — tautan tidak diklik) | Daftar polos 8 judul proyek saja, tanpa deskripsi/gambar/tanggal/tautan proyek individual | Observasi ulang halaman /projects live dan bangun isinya sesuai yang teramati | High |
| 5 | ABOUT | Seluruh halaman | Isi halaman ABOUT yang sebenarnya (tidak diamati — tautan tidak diklik) | Shell saja: nama "Kestrel Studio Press" + satu kalimat "Kestrel Studio Press is a photo production company." | Observasi ulang halaman ABOUT live dan bangun isinya sesuai yang teramati; bila memang sesingkat itu, halaman shell sudah benar | High |
| 6 | Homepage | Kolase — perilaku scroll | Scrolling menyusun ulang kolase (gambar bergeser posisi) dengan arah/jarak/pola yang tidak tercatat | Scroll menggeser tiap foto secara linear (translate ± berdasarkan scrollY, faktor 0.12–0.36 per foto) | Amati pola geser saat scroll di situs asli (arah, jarak, posisi akhir) dan samakan | Medium |
| 7 | Homepage | SEE MORE | Lingkaran outline merah + teks merah "SEE MORE" di atas poster Pale Orchid; tujuan klik tidak terverifikasi | Lingkaran yang sama, mengarah ke projects.html (tujuan ini ASUMSI, bukan hasil observasi) | Klik "SEE MORE" di situs asli dan catat tujuannya; samakan href bila berbeda | Medium |
| 8 | Semua halaman | Tipografi | Sans-serif condensed heavy (wordmark/judul hover) + sans-serif polos kecil (nav); tidak ada nama font yang dipublikasikan | Font sistem ("system sans Narrow"/"neutral grotesque Condensed"/Impact + system sans/neutral grotesque) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 9 | Semua halaman | Warna | Merah terang wordmark/nav/judul hover; hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi (~#FF0000) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 10 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤700 px: foto mengecil, wordmark 48vw) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Homepage adalah SATU kolase full-screen di atas kanvas putih — bukan halaman panjang top-to-bottom; tidak ada hero, fitur, atau section berurutan.
- Nav: "PROJECTS" kiri-atas dan "ABOUT" kanan-atas, merah, kecil, kapital semua, sans-serif polos.
- Wordmark raksasa "Kestrel Studio Press" merah terang, condensed, heavy, tengah, terpotong tepi viewport.
- Delapan foto stand-in dengan caption yang menyebut isi tiap foto seperti teramati (wanita berambut gelap/atasan merah; dua model; beach/pool; Glowball Sphere a desert city malam; meja kuning croissant + kartu ungu; poster THE PALE ORCHID, scooter teal; FRIENDLY - ORCHARD TV, two lead actors; sampul Folks, SEXIEST MAN ALIVE).
- Kontrol "SEE MORE": lingkaran outline merah + teks merah "SEE MORE", di atas poster Pale Orchid.
- Hover/fokus proyek menampilkan judulnya dalam huruf raksasa merah condensed di sepanjang bawah viewport (teramati dengan "THE PALE ORCHID").
- Scrolling menyusun ulang kolase (gambar bergeser posisi); scrolling TIDAK membuka section baru dan TIDAK menampilkan footer.
- Halaman PROJECTS hanya memuat 8 judul proyek yang tercatat — tidak ada proyek tambahan (tidak ada "MX" atau "Q Monthly" dari deskripsi the gallery, karena keduanya tidak terkonfirmasi live).
- Halaman ABOUT hanya memuat fakta yang diketahui (perusahaan produksi foto) — tidak ada teks about, sejarah, atau tim yang dikarang.
- Yang TIDAK ADA tetap tidak ada: tidak ada footer, kontak, tautan sosial, form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
11. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll dan hover section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
12. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7 (posisi foto, pemetaan judul-ke-foto, isi PROJECTS dan ABOUT, pola geser scroll, tujuan SEE MORE) — semuanya butuh klik/hover yang tidak dilakukan pada observasi 22 Nov 2026.
13. Halaman proyek individual tidak dibangun pada pass ini (tidak ada yang dibuka saat observasi); bila Fase 0 menargetkan 1–2 halaman proyek, observasi dan bangun setelah item 12.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada data live di situs ini (konten statis, dipimpin gambar).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Klaim the gallery "revealing projects for MX, Q Monthly, and more" tidak terkonfirmasi live dan tidak dimasukkan sebagai proyek di replika.
