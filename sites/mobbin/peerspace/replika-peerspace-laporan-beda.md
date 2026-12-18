# LAPORAN PERBEDAAN — Replika vs Situs Asli: Aperture Journal One (aperturejournalone.example)
# URL live: https://aperturejournalone.example
# Screenfolio: https://aperturejournalone.example
# JENIS SITUS: Marketplace / direktori — marketplace sewa venue/ruang
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex dan nama font adalah PERKIRAAN VISUAL dari capture, bukan dari
# stylesheet Aperture Journal One. Replika ini mengikuti CAPTURE SCREENFOLIO (Fase 0), BUKAN homepage
# live versi fetch Tole — keduanya berbeda substansial (item 1).
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/01-peerspace/Aperture Journal One/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-peerspace-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch1-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 12). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Aperture Journal One/index.html (satu layar, 13,8 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html ("Aperture Journal One", "Earn $50", "Inbox", "Bookings", "Boards",
  "What are you planning?", "Workshop", "Where?", "dallas", "When?", "Anytime",
  "Search", kelima "Dallas, …, USA", "Results powered by Mapline",
  "Find a space.", "Fulfill your vision.", "Meeting — Industrial Loft",
  "MINNEAPOLIS MN, US").
- Cek negatif lolos: TIDAK ADA konten homepage live versi Tole di build
  ("A space for every moment", "Why Aperture Journal One", "If walls could talk",
  "List your space", "Earn income as a Aperture Journal One host", "From $750", "01 / 03" —
  semuanya 0×); TIDAK ADA Chrome Screenfolio ("See similar", "Save", "Copy" — 0×).
- Yang paling merusak kemiripan: (1) foto hero asli diganti stand-in SVG — foto adalah
  hampir seluruh isi visual layar ini; (2) capture Screenfolio dan homepage live versi Tole
  adalah dua tampilan yang berbeda substansial, dan pass ini mengikuti capture.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Layar hero | Foto hero | Foto asli interior loft terang (jendela besar, tanaman, orang di meja) — fotografi nyata beresolusi tinggi | Pengganti SVG/gradien (jendela, tanaman, meja, siluet orang) yang dibangun dari deskripsi Fase 0 | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Layar hero | Seluruh layar | Capture Screenfolio vs homepage live: DUA tampilan berbeda (lihat spesifikasi §12) | Build mengikuti capture Screenfolio (Fase 0) | KONFLIK SUMBER: observasi ulang live site dan tentukan apakah capture Screenfolio adalah varian hero/search yang berbeda atau live site sudah berubah sejak capture; bila live site saat ini memang seperti capture, tidak ada yang perlu diubah; bila tidak, putuskan eksplisit mana yang jadi acuan | High |
| 3 | Layar hero | Pita hitam bawah | Pita hitam di bawah hero; isi/teks di dalamnya (jika ada) tidak terlihat karena tepi bawah capture sedikit terpotong di viewport | Pita hitam kosong 48px di tepi bawah | Observasi ulang capture/live dengan viewport penuh; bila ada teks di dalam pita, salin verbatim dan tambahkan | Medium |
| 4 | Layar hero | Header — avatar | Avatar lingkaran (detail foto/inisial/warna tidak tercatat) | Lingkaran netral gradien abu sebagai stand-in | Observasi ulang dan ganti stand-in dengan isi avatar yang teramati (atau tandai tetap sebagai stand-in bila tidak bisa diverifikasi) | Medium |
| 5 | Layar hero | Dropdown lokasi | Dropdown terbuka dengan 5 saran "Dallas…"; item terpilih/highlight (jika ada) tidak tercatat | Daftar 5 saran + "Results powered by Mapline", tanpa highlight item tertentu | Observasi ulang dan tandai item yang ter-highlight/terpilih bila ada | Low |
| 6 | Layar hero | Kartu pencarian | Tombol "Search →" mengarah ke halaman hasil pencarian | Tombol tanpa navigasi (halaman hasil tidak teramati di capture) | Amati halaman hasil pencarian dan bangun alurnya bila halaman hasil termasuk cakupan | Medium |
| 7 | Layar hero | Header nav | Tautan "Earn $50", "Inbox", "Bookings", "Boards" mengarah ke halaman/area akun | Tautan tanpa navigasi (tujuan klik tidak teramati di capture) | Amati tujuan tiap tautan; "Inbox"/"Bookings"/"Boards" ada di balik login — catat bila hanya tampilan luarnya yang bisa direplikasi | Low |
| 8 | Semua | Warna & tipografi | Palet dan font situs asli | Hex (#000000, #ffffff, #111111, #6b7280, #d9d9d9, #c9c9c9, dst.) adalah PERKIRAAN VISUAL dari capture; nama font tidak dipublikasikan — stack condensed/sans sistem dipakai sebagai pengganti | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Layar hero | Headline | Headline condensed tebal, dua baris, putih/abu | Headline condensed tebal (stack sistem "Arial Narrow" dkk.), baris 1 putih, baris 2 abu #d9d9d9 (perkiraan visual) | Verifikasi nama font asli dan pembagian warna baris 1 vs baris 2 dari observasi yang lebih tajam; samakan bila berbeda | Low |
| 10 | Semua | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: kartu menumpuk, headline mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Semua | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 12 | Semua | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "Aperture Journal One", "Earn $50", "Inbox", "Bookings", "Boards", avatar (lingkaran).
- Kartu pencarian: label + nilai verbatim — "What are you planning?" / "Workshop",
  "Where?" / "dallas" (huruf kecil dipertahankan), "When?" / "Anytime", tombol hitam "Search →".
- Dropdown lokasi TERBUKA seperti di capture: "Dallas, TX, USA", "Dallas, GA, USA",
  "Dallas, OR, USA", "Dallas, NC, USA", "Dallas, PA, USA", footer "Results powered by Mapline".
- Headline: "Find a space." / "Fulfill your vision." — dua baris, kiri-bawah, tebal condensed.
- Caption kanan-bawah: "Meeting — Industrial Loft" / "MINNEAPOLIS MN, US".
- Pita hitam di bawah hero.
- Layout satu layar full-bleed 1440×900, desktop landscape; tanpa frame ponsel.
- Yang TIDAK ADA tetap tidak ada: tidak ada section di bawah hero, tidak ada footer,
  tidak ada kartu listing ber-harga, tidak ada "Why Aperture Journal One"/blog/host CTA (itu isi
  homepage live versi Tole, bukan capture), tidak ada form selain kartu pencarian,
  tidak ada popup/modal/banner cookie/newsletter, tidak ada video/audio/peta/3D,
  tidak ada pengalih bahasa atau toggle gelap/terang, tidak ada Chrome Screenfolio.
- Perbaikan audit format lama Tole (tambah search bar di bawah hero headline, tampilkan
  ketiga alasan "Why Aperture Journal One" sekaligus, tambah strip listing ber-harga) SENGAJA tidak
  diterapkan — aturan Moy: tiru yang di-capture apa adanya, jangan tambah/ubah.
  (Search bar sudah ada di capture sebagai kartu pencarian — itu yang dibangun.)

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum
    menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 10, 11 (konflik capture-vs-live,
    isi pita hitam, detail avatar, highlight dropdown, alur Search, tujuan nav,
    layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login (Inbox, Bookings, Boards) dan halaman listing/detail venue: isi
  tidak teramati, tidak dibangun; hanya tampilan luar (label nav) yang direplikasi.
- Data dinamis: saran lokasi dropdown adalah snapshot observasi 22 Nov 2026.
- Foto hero berhak cipta tidak disalin mentah — replika memakai pengganti SVG dan
  mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font adalah perkiraan visual dari capture — bukan nilai dari Aperture Journal One
  atau stylesheet, dan dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku tablet/mobile yang tidak teramati ditulis "unverified" di spesifikasi dan
  dicatat sebagai perbedaan (item 10), bukan ditebak.
- Perbandingan berdampingan live belum dilakukan pada pass ini (item 12).
