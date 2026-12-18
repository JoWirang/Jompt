# LAPORAN PERBEDAAN — Replika vs Situs Asli: Pebble Craft 80
# URL: https://pebblecraft80.example
# JENIS SITUS: Company profile / landing page untuk agensi Storefronta/web
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 7 (4 Terverifikasi, 3 BELUM TERAMATI, 1 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/04-pebblecraft80/pebblecraft80-agency/) terhadap dokumen
# spesifikasi Fase 2 (replika-pebblecraft80-agency-spesifikasi.md) dan kedua berkas sumbernya
# (godly-research-2026-11-22.md bagian "4. Pebble Craft 80" dan
# godly-fase-0-batch1-2026-11-22.md bagian "04. Pebble Craft 80"), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 17.777 byte), work.html (9.237 byte), services.html (8.519 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Storefronta stores that sell, and keep selling.", "Check my store for free",
  "paste your store url", "Everything a site needs, nothing it doesn't", "Launch",
  "$11,500", "Grow", "$17,000", "Scale", "$21,500", "Book intro call",
  "100 Harbor Ave, Southbay", "Talk to Marco", "Pebble Craft 80 / US",
  "14 days", "21 days", "28 days", "+77% search impressions", "3.5x sales").
- Yang paling merusak kemiripan: foto/video asli diganti stand-in gradien/siluet
  (tidak bisa disalin mentah — berhak cipta), dan isi halaman Work/Services di luar
  daftar footer tidak tercatat sehingga kedua halaman itu hanya berisi item yang
  tercatat. Spesifikasi mengikuti SITUS LIVE; konsep desktop Mac lama (dari kurasi
  Godly) sengaja TIDAK dibangun — itu riwayat perubahan, bukan isi situs live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Foto/video full-bleed orang bermain basket di gym (berhak cipta) | Gradien gelap + siluet SVG pemain basket (stand-in) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto/video asli — media berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Selected Work | Video cards (video tampil "Unable to play media" di browser observasi) | Kartu statis gradien dengan label "Video" — video diganti placeholder statis | Bila video asli tersedia berlisensi bebas, ganti placeholder dengan video; bila tidak, placeholder statis ini sudah sesuai instruksi | High |
| 3 | Work, Services | Isi halaman | Isi halaman Work dan Services di luar daftar footer (heading, deskripsi case/layanan, stat case lain) | Work: hanya "All work" + 5 case (Harlow Associates, Lumen Strata, Ilsa Moravec, The Outpost Agency, KOVA) dengan 2 stat yang tercatat; Services: hanya "All services" + 6 item "What we do" + strip teknologi | Observasi ulang halaman Work dan Services di situs live dan salin heading, deskripsi, dan stat verbatim, lalu lengkapi kedua halaman. Jangan mengarang isi | High |
| 4 | Homepage | Hero | Sub-teks/label/tombol selain headline — tidak tercatat apakah ada | Hanya headline "Storefronta stores that sell, and keep selling." — tidak ada sub-teks atau tombol tambahan | Observasi ulang hero: catat sub-teks/label/tombol bila ada, lalu tambahkan; bila memang tidak ada, sudah sesuai | Medium |
| 5 | Homepage | Store-URL checker | Input "paste your store url" + tombol "Check my store for free"; hasil setelah submit tidak tercatat | Form dicegah submit (tidak ke mana-mana, tidak ada pesan hasil) | Observasi ulang: submit URL dan catat hasil/pesan yang tampil, lalu bangun alurnya | Medium |
| 6 | Homepage | Pricing calculator | Kalkulator interaktif (pemilih jumlah produk/paket); opsi dan logika tidak tercatat | Stepper jumlah produk (1–100) + 3 kartu paket yang bisa dipilih; pemetaan 1–10 → Launch, 11–25 → Grow, 26+ → Scale adalah ASUMSI build, bukan hasil observasi (ditandai di kode dan di sini) | Observasi ulang kalkulator live: catat opsi pemilih, rentang, dan cara harga berubah, lalu ganti pemetaan asumsi dengan logika asli | Medium |
| 7 | Semua halaman | Pemilih negara/mata uang | Pemilih United States/USD atau Europe/EUR ada di situs; posisi persis tidak tercatat | Tombol pemilih diletakkan di footer (bawah) dan berfungsi toggle US/USD ↔ Europe/EUR | Observasi ulang posisi pemilih di situs live dan pindahkan ke posisi aslinya | Medium |
| 8 | Semua halaman | Header — portrait | Pill "Talk to Marco" memakai portrait (foto kecil); dua gambar kecil gagal dimuat di sesi observasi | Lingkaran gradien pengganti (tanpa foto) | Bila foto portrait tersedia berlisensi bebas atau dari sumber yang diizinkan, ganti lingkaran gradien dengan foto; bila tidak, tetap sebagai perbedaan | Medium |
| 9 | Semua halaman | Tipografi & warna | Sans, headline putih sangat besar; nama font, berat font, warna latar di bawah hero, dan hex tidak tercatat | Font sistem (system sans/sans); headline font-weight 700; latar bawah hero putih; hex perkiraan dari spesifikasi | Bila nama font/berat/warna teridentifikasi dari sumber tepercaya, samakan; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 10 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: pill membungkus, grid jadi 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Low |
| 11 | Homepage | Contact blocks | Tiga blok "Send your link", "Book 15 min", "Write one line"; isi/tautan/tombol di dalam tiap blok tidak tercatat | Tiga blok hanya berisi judulnya saja | Observasi ulang tiap blok dan lengkapi isi/tautan/tombol verbatim | Low |
| 12 | Semua halaman | Header — Search | Menu memuat "search"; bentuknya (ikon/tombol/kolom) tidak tercatat | Tombol teks "Search" di pill putih tengah | Observasi ulang bentuk kontrol search dan samakan (ikon vs teks vs kolom input) | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: pill mengambang — pill hitam kiri "Pebble Craft 80 / US", pill putih tengah Work / Services / Apps / About / Features / Stack / Skills / Research / search, pill hitam kanan "Talk to Marco" — bukan bar navigasi konvensional.
- Hero: headline verbatim "Storefronta stores that sell, and keep selling." (putih, sangat besar, di atas foto/video full-bleed).
- Store-URL checker: placeholder "paste your store url" + tombol hitam "Check my store for free".
- Services strip: "Everything a site needs, nothing it doesn't" + Storefronta, Siteflow, Next.js, Clarity CMS, Paystream, Basekit.
- Selected Work: Harlow Associates +77% search impressions, Lumen Strata 3.5x sales, Ilsa Moravec.
- Pricing: Launch $11,500/14 days, Grow $17,000/21 days, Scale $21,500/28 days, "Book intro call".
- Contact blocks: "Send your link", "Book 15 min", "Write one line".
- Footer: kelompok What we do / Work / Company / Legal + sosial (Picturegram, Linkline, Portfolionet, Pinboardly, Codehub), Marco, Northport/Southbay, "100 Harbor Ave, Southbay", © 2026.
- Arsitektur: multi-page — homepage + Work + Services sebagai halaman terpisah dengan navigasi antar-halaman yang berfungsi.
- Konsep desktop Mac lama (Finder, Dock, "Rainy Window", "17 Projects shipped") TIDAK ada di replika — benar, karena itu hanya riwayat kurasi Godly, bukan isi situs live.
- Yang TIDAK ADA tetap tidak ada: tidak ada login/paywall, toggle gelap/terang, peta, audio, 3D, popup, banner cookie, newsletter, keranjang, atau checkout.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 3, 4, 5, 6, 7, 11, 12 (isi Work/Services, hero, hasil checker, logika kalkulator, posisi pemilih negara/mata uang, isi contact blocks, bentuk search) dan item 10 (layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: harga ($11,500 / $17,000 / $21,500) adalah snapshot observasi 22 Nov 2026, bukan live.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1, 2, 8).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Pemetaan stepper produk → paket di kalkulator adalah asumsi build (item 6), bukan fakta observasi.
