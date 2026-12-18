# LAPORAN PERBEDAAN — Replika vs Situs Asli: Kopi Senja 72 (kopisenja72.example)
# URL: https://kopisenja72.example
# JENIS SITUS: Company profile / landing page untuk produk (RV 100% listrik), dengan pemesanan ala e-commerce
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (7 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live (13 gerakan terdokumentasi, 10 belum teramati — 8 BELUM TERAMATI + 2 klaim lama TIDAK terverifikasi: "tidak ada video yang terputar" dan "tidak ada banner cookie").
# Catatan: palet hex adalah palet yang DIPUBLIKASIKAN Land-book (verbatim); hex lain di replika adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/16-pebble-flow/pebblelife-com/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-pebblelife-com-spesifikasi.md) dan berkas
# observasi (landbook-research-2-2026-11-22.md §6 dan
# landbook-fase-0-batch2-2026-11-22.md §6), termasuk parse HTML dan pengecekan string
# verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~21 KB) — SATU halaman saja.
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Expand your range.", "The all-electric Kopi Senja 72.", copy hero lengkap,
  "Starting at $1,064/mo*", footnote harga yang terpotong persis, ketiga deskripsi
  kartu fitur, "25 ft length", "6,200 lbs", "45 kWh battery", "7 days off-grid",
  kutipan testimonial, "Designed in California. Built for the road.", kelima
  pertanyaan FAQ, "Get pricing and incentives", "Enter your email", "Subscribe",
  "© 2025 Kopi Senja 72 Life, Inc.", "Starting at $109k/mo*").
- Yang paling merusak kemiripan: (1) foto RV asli diganti stand-in SVG/gradien
  (berhak cipta, tidak bisa disalin mentah); (2) isi jawaban FAQ, deskripsi 3 kartu
  fitur, isi galeri, dan halaman-halaman sub (fitur/spesifikasi, Order/Build your
  Kopi Senja 72, Book a Tour) tidak terekam dalam observasi sehingga tidak dibangun —
  replika ini hanya homepage dengan bagian-bagian yang kontennya terverifikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Gallery | Foto RV asli (hero + foto interior/eksterior galeri) | Semua foto diganti stand-in SVG/gradien (siluet trailer, panel gradien) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | FAQ | 5 pertanyaan + jawaban lengkap | 5 pertanyaan tampil sebagai accordion; tiap panel jawaban berisi penanda "[Answer not captured in observation — see specification §12]" | Observasi ulang halaman FAQ dan salin tiap jawaban verbatim, lalu isi panel accordion | High |
| 3 | Homepage | Fitur | 6 kartu fitur dengan deskripsi masing-masing | Hanya 3 kartu pertama berisi deskripsi; kartu "Off-grid power", "Remote control", "Smart home" hanya judul (tanpa deskripsi) | Observasi ulang dan salin deskripsi ketiga kartu itu verbatim, lalu isi kartu | High |
| 4 | Homepage | CTA | "Now Delivering Nationwide. Starting at $109k/mo*" (screenshot Land-book) vs "$1,064/mo" (live, pita §7.4) — KONFLIK | Pita memakai "$1,064/mo*" (live terverifikasi); CTA memakai "$109k/mo*" (sesuai catatan research untuk CTA) | Verifikasi ulang angka CTA di live page: apakah CTA live benar menampilkan "$109k/mo*" (kemungkinan typo situs asli) atau "$1,064/mo*"; samakan replika dengan hasil verifikasi. JANGAN samakan kedua angka sebelum terverifikasi | High |
| 5 | — | Halaman fitur/spesifikasi, Order / Build your Kopi Senja 72, Book a Tour | Halaman-halaman tersebut ada di situs asli (peta situs Fase 0) | TIDAK dibangun — hanya homepage | Observasi tiap halaman (isi fitur detail, isi spesifikasi detail, alur konfigurator/pemesanan, halaman Book a Tour) dan bangun sebagai halaman terpisah dengan navigasi yang berfungsi | High |
| 6 | Homepage | Gallery | Foto interior/eksterior RV (jumlah, urutan, caption tidak terekam) | 3 panel placeholder gradien (jumlah 3 adalah asumsi replika, bukan hasil observasi) | Observasi ulang galeri: hitung foto, catat urutan/caption dan model interaksinya (carousel vs grid), lalu bangun sesuai | Medium |
| 7 | Homepage | Footer | Kolom "Flow, Company, Support, Legal" (live) vs grup "Kopi Senja 72, Experience, Community, Support, About" (Fase 0) — KONFLIK | Kolom memakai nama versi live; tautan Fase 0 ditempatkan ke kolom yang paling dekat; kolom Legal kosong (tautannya tidak terekam) dan tautan Experience/Community tidak ditampilkan karena penempatannya belum terverifikasi | Observasi ulang footer: catat nama kolom dan tautan tiap kolom verbatim, lalu bangun sesuai | Medium |
| 8 | Homepage | Header | Menu live "Flow, Features, Specs, Gallery, FAQ, Book a Tour, Order" vs menu Fase 0 "Kopi Senja 72, Experience, Community; Support, Login; Book a Tour; Order ('Shipping now')" — KONFLIK | Header memakai versi live; "Login" dan label "Shipping now" tidak ditampilkan | Verifikasi ulang menu header live dan samakan; bila "Login" memang ada, tambahkan tautannya (isi di balik login tetap tidak dibangun) | Medium |
| 9 | Homepage | Tab use-case, carousel testimoni | Fase 0 mencatat tab use-case dan carousel testimoni; research mencatat satu kutipan testimonial dan carousel 3 kartu (fitur) | Tab use-case TIDAK dibangun (label/isi tab tidak terekam — tidak dikarang). Testimonial dibangun sebagai satu kutipan tunggal | Observasi ulang: catat label dan isi tiap tab use-case serta apakah testimonial berupa carousel; bangun sesuai model interaksinya (tab tetap tab, carousel tetap carousel) | Medium |
| 10 | Homepage | Banner "Get pricing and incentives" | Diklik dan tidak bernavigasi (teramati); tujuan sebenarnya tidak terverifikasi | Tombol tidak bernavigasi (sesuai yang teramati) | Verifikasi tujuan banner yang sebenarnya (halaman pricing/incentives?) dan samakan bila ada navigasi | Medium |
| 11 | Homepage | Hero | Area media hero kosong saat capture (kemungkinan video masih loading) — foto vs video belum terverifikasi penuh | Foto RV diganti stand-in SVG statis (siluet trailer di gradien) | Verifikasi sifat media hero (foto vs video) dan ganti stand-in dengan yang sesuai | Medium |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: kartu menumpuk, grid 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi & warna | Sans Serif (Land-book); headline cokelat gelap hangat; oranye untuk CTA utama — hex oranye TIDAK tercatat, nama font TIDAK dipublikasikan | Font sistem (Helvetica/Arial) sebagai pendekatan; oranye generik #E86A1C dan krem #F4EDE1 sebagai PERKIRAAN VISUAL | Bila nama font dan hex oranye/krem teridentifikasi dari sumber tepercaya, ganti dengan nilai tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Banner oranye: "Get pricing and incentives", tidak bernavigasi saat diklik (sesuai yang teramati).
- Header: wordmark "Kopi Senja 72", menu "Flow" / "Features" / "Specs" / "Gallery" / "FAQ", "Book a Tour", tombol "Order" oranye.
- Hero: latar krem, "Expand your range.", "The all-electric Kopi Senja 72.", copy lengkap "The Kopi Senja 72 is a 100% electric travel trailer that tows itself, parks itself, and powers your life off-grid.", tombol "Book a Tour" (beige) dan "Order" (oranye).
- Pita: "Now Delivering Nationwide. Starting at $1,064/mo*" + footnote terpotong persis "*Estimated payment based on $159,000 price, 20% down, 240 monthly payments at 7.99% APR for well-qualified buyers…" (tidak dilengkapi).
- Fitur: judul "The all-electric Kopi Senja 72.", keenam nama kartu verbatim, ketiga deskripsi kartu verbatim lengkap; carousel horizontal 3 kartu tetap carousel (scroll-snap, bukan grid statis).
- Specs band: "25 ft length", "6,200 lbs", "45 kWh battery", "7 days off-grid" — keempatnya utuh verbatim.
- Testimonial: "The Kopi Senja 72 changed how we travel. It's like a home that follows you." — tanpa nama yang dikarang (nama pemilik tidak terekam).
- "Why Kopi Senja 72": "Designed in California. Built for the road."
- FAQ: kelima pertanyaan verbatim, tetap accordion (klik membuka/menutup; bukan semua jawaban tampil sekaligus).
- CTA: "Expand your range.", "Now Delivering Nationwide. Starting at $109k/mo*" (sesuai catatan research untuk CTA — lihat item 4), tombol "Explore the features" dan "Build your Kopi Senja 72".
- Footer: "Join the Kopi Senja 72 community.", field "Enter your email", tombol "Subscribe" (form hanya tampil, tidak di-submit — sesuai observasi), "© 2025 Kopi Senja 72 Life, Inc."
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman pricing terpisah, tidak ada popup/banner cookie yang ditambahkan, tidak ada toggle gelap/terang, tidak ada pengalih bahasa, tidak ada halaman konfigurator "Build your Kopi Senja 72" dan Login yang dikarang isinya.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (jawaban FAQ, deskripsi 3 kartu, angka CTA, halaman sub, galeri, footer, header, tab use-case, tujuan banner, media hero, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login (akun pemilik) dan alur konfigurator/pemesanan "Build your Kopi Senja 72" tidak bisa direplikasi penuh — hanya tampilan luarnya yang tercatat, dan itu pun tidak terekam isinya; keduanya tidak dibangun di pass ini.
- Data harga ($1,064/mo / $159,000) adalah snapshot saat observasi (22 Nov 2026), bukan live.
- Foto berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
