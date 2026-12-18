# LAPORAN PERBEDAAN — Replika vs Situs Asli: SignalOps 57 (signalops57.example — layar LANDING PAGE, Mobbin 21)
# URL layar Mobbin: https://signalops57.example
# URL situs live: https://signalops57.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — home service business software)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:22 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Mobbin, bukan nilai dari stylesheet SignalOps 57.
# Replika ini mengikuti CAPTURE MOBBIN (Fase 0), bukan homepage live yang dideskripsikan Tole —
# keduanya berisi landing page SignalOps 57 yang BERBEDA (lihat item 1 dan spesifikasi §12).
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 8 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/21-jobber/SignalOps 57/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-jobber-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch3-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 12). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: SignalOps 57/index.html (satu layar desktop 1440×900, 8,5 KB, self-contained).
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (headline "The only tool your business needs to succeed", sub-copy "Join 250,000+ businesses
  that use SignalOps 57 to quote, schedule, invoice, and get paid — faster.", "Get started",
  "or book a demo", "No credit card required", "4.6/5 (1,400+ reviews)",
  "HOME SERVICE BUSINESS SOFTWARE", "TRUSTED BY HOME SERVICE BUSINESSES OF ALL SIZES",
  kesepuluh nama logo trusted-by, "Simplify your day-to-day operations",
  "Scheduling, quoting, invoicing, and payments in one place.", nav Products/Pricing/Resources/
  Log in/Get started).
- Cek negatif lolos: TIDAK ADA satu pun string versi live Tole di build ("Run a stronger service
  business", "Start Free Trial", "13,861", "4,883", "400,000", "92 million",
  "AI built for blue collar", "You've got this", "1-888-721-1115" — semuanya 0×).
  Build mengikuti Fase 0, bukan generation prompt Tole.
- Yang paling merusak kemiripan: (1) konflik sumber — capture Mobbin dan live site Tole adalah
  dua versi landing page SignalOps 57 yang berbeda, sehingga replika ini hanya mereplikasi SATU
  varian; (2) capture terpotong di bawah foto ketiga — footer dan semua section bawah tidak
  terlihat dan tidak dibangun; (3) ketiga foto asli diganti stand-in gradien.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Landing page | Seluruh halaman | Capture Mobbin (Fase 0) dan homepage live (Tole) adalah DUA versi landing page SignalOps 57 yang berbeda: headline, CTA, rating, dan section tidak sama (Fase 0: "The only tool your business needs to succeed" / "Get started" / "4.6/5 (1,400+ reviews)"; Tole: "Run a stronger service business" / email + "Start Free Trial" / "4.8" dan "4.5") | Replika mengikuti FASE 0 (capture Mobbin) | Observasi ulang live signalops57.example dan tentukan apakah ini varian A/B, halaman berubah antara crawl Mobbin (6 Nov 2026) dan fetch live (22 Nov 2026), atau dua landing page berbeda; bila perlu, buat replika varian kedua secara terpisah | Critical |
| 2 | Landing page | Foto besar, foto kecil | Foto asli: pekerja dengan toolbox biru; pria dan wanita di dalam van (bernuansa hijau) | Stand-in gradien CSS (biru untuk foto besar, hijau untuk foto van) + aria-label deskriptif; bukan foto asli | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 3 | Landing page | Foto ketiga dan bawah | Foto ketiga di bawah foto van + section lanjutan + footer ada di halaman asli | TIDAK DIBANGUN — capture terpotong di bawah foto ketiga | Observasi ulang capture/scroll lebih jauh (atau live site) dan salin isi bagian bawah verbatim, lalu bangun | High |
| 4 | Landing page | Hero | Tidak ada field email / tombol "Start Free Trial" di capture ini | TIDAK ADA field email / "Start Free Trial" — SAMA dengan capture | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole menyuruh membangun email input + "Start Free Trial" karena itu yang ada di versi live. Aturan Moy melarang menambah elemen yang tidak ada di target observasi (capture Fase 0). Bukan bug; jangan "diperbaiki" dengan menambah form | — |
| 5 | Landing page | Hero — rating | "4.6/5 (1,400+ reviews)" dengan 5 bintang emas (capture) | Sama — 5 bintang emas + "4.6/5 (1,400+ reviews)" | Rating versi live Tole ("4.8" / 13,861 App Store; "4.5" / 4,883 Google Play) TIDAK dipakai — benar, karena tidak ada di capture. Bila item 1 memastikan varian, tidak ada perbaikan | — |
| 6 | Landing page | Trusted-by strip | Strip logo brand (bentuk tiap logo: gambar vs wordmark tidak tercatat rinci) | Nama brand sebagai wordmark teks dengan variasi bobot/gaya huruf secukupnya | Observasi ulang capture dan catat bentuk persis tiap logo (apakah gambar logo asli atau teks); ganti wordmark dengan logo yang benar bila tersedia | Medium |
| 7 | Landing page | Header/nav | Nav "SignalOps 57 / Products, Pricing, Resources, [Log in], Get started" | Sama (label + urutan); URL tiap item tidak tercatat sehingga tautan memakai href "#" | Catat URL tiap item nav dari live site; sambungkan tautan | Medium |
| 8 | Landing page | Header/nav | Perilaku dropdown nav, perilaku header saat scroll, hover state | Tidak tercatat — nav tampil statis tanpa dropdown | Amati di live site/capture apakah ada dropdown dan perilaku scroll header; bangun bila terverifikasi | Low |
| 9 | Landing page | Warna & tipografi | Palet dan font situs asli | Hex (dark teal #0d3b36, emas #f5b301, dst.) adalah PERKIRAAN VISUAL dari capture; nama font serif/sans tidak dipublikasikan SignalOps 57 (dipakai Georgia/system sans sebagai pengganti) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 10 | Landing page | Layout | Lebar container, padding sisi, jarak antar-section, posisi persis foto di capture | Pendekatan wajar untuk viewport 1440×900 (container ±1200px, hero rata tengah, foto besar lebar penuh) — posisi persis tidak tercatat rinci di Fase 0 | Ukur dari capture Mobbin (atau live site) dan samakan container/padding/jarak bila berbeda | Medium |
| 11 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo "SignalOps 57", "Products", "Pricing", "Resources", "[Log in]", tombol "Get started".
- Hero: eyebrow "HOME SERVICE BUSINESS SOFTWARE" (small caps, dark teal), headline serif "The only tool your business needs to succeed", sub-copy "Join 250,000+ businesses that use SignalOps 57 to quote, schedule, invoice, and get paid — faster.", tombol "Get started" + "or book a demo", "No credit card required", 5 bintang emas + "4.6/5 (1,400+ reviews)".
- Trusted-by: label "TRUSTED BY HOME SERVICE BUSINESSES OF ALL SIZES" + kesepuluh nama brand dalam urutan tercantum Fase 0.
- Foto besar pekerja dengan toolbox biru (sebagai stand-in) di bawah strip trusted-by.
- Section "Simplify your day-to-day operations" + "Scheduling, quoting, invoicing, and payments in one place." + foto-foto kecil bernuansa hijau (sebagai stand-in).
- Yang TIDAK ADA tetap tidak ada: tidak ada field email, tidak ada "Start Free Trial", tidak ada carousel owner, stats band, blok AI, section industri, closing CTA, atau footer — karena tidak ada di capture yang direplikasi.
- Perbaikan audit format lama Tole (tambah screenshot produk di hero, nyatakan panjang trial, rapikan carousel owner, tambah contoh AI, server-rendered nav/footer) SENGAJA tidak diterapkan — aturan Moy: tiru target observasi apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 3, 6, 7, 8, 10, 11 (varian landing page, bagian bawah capture, bentuk logo, URL nav, perilaku nav/scroll, ukuran layout, layout tablet/mobile).

## Batasan yang jujur
- Konflik sumber: capture Mobbin dan live site Tole adalah dua versi landing page yang berbeda; replika ini mengikuti capture Mobbin (Fase 0) dan mencatat versi live di spesifikasi §12 — bukan diklaim sebagai satu-satunya versi SignalOps 57.
- Bagian bawah capture terpotong: foto ketiga dan semua di bawahnya (termasuk footer) tidak teramati dan tidak dibangun.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 2).
- Hex dan nama font adalah perkiraan visual / pengganti sistem — bukan nilai dari SignalOps 57 atau stylesheet, dan dicatat sebagai perbedaan (item 9), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Isi di balik login ("Log in" / trial signup): tidak dimasuki, tidak dibangun; hanya tampilan luar (tautan nav) yang direplikasi.
- Data live: tidak ada live data yang teramati di capture; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
