# LAPORAN PERBEDAAN — Replika vs Situs Asli: SyncHarbor House
# URL: https://syncharborhouse.example
# JENIS SITUS: Company profile / landing page (membership personal-finance berbayar; dashboard SaaS di balik login)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (9 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 26 (23 Nov 2026) — 14 gerakan terverifikasi, 6 belum teramati (5 BELUM TERAMATI + 1 TIDAK terverifikasi: hover 'Membership' tidak membuka dropdown); chip 'Save more' terverifikasi bernavigasi ke sign-up syncharborhouse.example, bukan memfilter konten; 'Money Map' terverifikasi pinned/sticky dengan tombol 'Pay off debt' yang mengganti tampilan ponsel; build HTML tidak diubah.
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/11-fruitful/fruitful-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-fruitful-com-spesifikasi.md) dan berkas observasi
# (landbook-research-2-2026-11-22.md bagian "## 1. SyncHarbor House" dan
# landbook-fase-0-batch2-2026-11-22.md bagian "## 1. SyncHarbor House"), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: fruitful-com/index.html (homepage, 29 KB), fruitful-com/pricing.html (9,8 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis (setelah HTML-unescape): semua teks kunci terkonfirmasi
  ada di index.html ("Your money, finally figured out.", "Free for 3 months, then
  $10/mo with annual billing", "Trusted by 12,000+ members", "4.00% APY",
  "© 2025 SyncHarbor House Financial, Inc. All rights reserved.", "4.9 | Excellent (2025)",
  "MONEY APP OF THE DAY", "I paid off $15,000 in credit card debt in 11 months.",
  "No one should have to worry about money.", "Anthony Denaro, SyncHarbor House Founder & CEO",
  kelima tab "Built for your whole financial life.", ketiga tab "Your money is
  organized." / "Your goals get a plan." / "Your future starts now.", ketiga kutipan
  review + ketiga nama "member since 2023/2024", keempat langkah How it works, ketujuh
  pertanyaan FAQ) dan di pricing.html ("$0 forever", "$999/year or $250/quarter",
  "For a taste of SyncHarbor House.", "For the full SyncHarbor House experience.",
  "Guide (real human)", "Get started free", "Start free trial",
  "Free forever, no credit card required.", "© 2025 SyncHarbor House Financial, Inc.
  All rights reserved."). Daftar frasa hero berotasi lengkap 18 entri (termasuk
  duplikat "retirement" dan "spending less" seperti tercatat) ada di index.html.
- Yang paling merusak kemiripan: jawaban FAQ tidak tercatat sehingga accordion hanya
  berisi penanda "[Answer not captured verbatim…]"; halaman Guidance / Save & Spend /
  Invest / Guides tidak dibangun karena isinya tidak tercatat; dan foto asli diganti
  stand-in gradien (foto hero masih "pending" saat observasi, video testimoni
  "Unable to play media").

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | FAQ | 7 pertanyaan + jawaban lengkap | 7 pertanyaan tampil; jawaban berupa penanda "[Answer not captured verbatim — not observed in this pass.]" | Observasi ulang FAQ dan salin tiap jawaban verbatim, lalu isi accordion | High |
| 2 | Pricing | FAQ | 7 pertanyaan + jawaban lengkap | 7 pertanyaan tampil (termasuk "What is a guide?" dua kali, seperti tercatat); jawaban berupa penanda | Observasi ulang FAQ pricing dan salin tiap jawaban verbatim, lalu isi accordion | High |
| 3 | (tidak dibangun) | Guidance /guidance, Save & Spend /cash-and-card, Invest, Guides /guides | Halaman-halaman produk Membership + Guides ada di situs asli | TIDAK DIBANGUN — isinya tidak tercatat di research file | Observasi tiap halaman (teks, section, harga) lalu bangun sebagai halaman terpisah | High |
| 4 | Homepage | Hero, Testimonial, Founder | Foto hero, foto/video testimoni, foto founder (asli, berhak cipta) | Stand-in gradien/siluet (panel gradien mint; panel video gradien hijau + ikon play) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 5 | Homepage | Header | Menu header — DUA VERSI tercatat (Fase 0: Membership → Guidance / Save & Spend / Invest, Guides, Get started; research live: Products, Why SyncHarbor House, Resources, Learn, "Get SyncHarbor House") | Build memakai versi research live (Products, Why SyncHarbor House, Resources, Learn, Log in, "Get SyncHarbor House"); versi Fase 0 hanya dicatat di spesifikasi §2/§12 | Cek ulang header di situs asli saat ini dan samakan dengan versi yang tampil; bila versi Fase 0 yang benar, ganti menu + bangun halaman Guidance/Save & Spend/Invest | High |
| 6 | Homepage | Header — dropdown | Dropdown Products / Why SyncHarbor House / Resources / Learn (atau Membership) punya isi | Menu tampil sebagai tautan "#" tanpa isi dropdown (isi tidak tercatat) | Observasi isi tiap dropdown dan bangun dropdown-nya | Medium |
| 7 | Homepage | Hero — frasa berotasi | Frasa tujuan berotasi (daftar 18 frasa tercatat); penempatan persis di dalam/di sekitar input tidak tercatat | Frasa berotasi ditampilkan di dalam pill input setelah "I want to focus on…", berganti tiap 2,5 detik (interval ini asumsi — tidak tercatat) | Verifikasi penempatan dan interval rotasi di situs asli; samakan | Medium |
| 8 | Homepage | Footer | Kolom Company, Products, Resources, Legal dengan nama tautan lengkap; membership disclosure text lengkap; ikon sosial (jaringan tercatat) | Hanya tautan terverifikasi yang tampil (Pricing; "vs Financial Advisors"; "vs Banks"); kolom lain berisi penanda "[Link names not captured verbatim]"; disclosure berupa penanda; ikon sosial berupa lingkaran generik tanpa label jaringan | Observasi footer lengkap dan salin semua nama tautan + disclosure text verbatim; catat jaringan sosialnya | Medium |
| 9 | Homepage | FAQ — form "Ask a question" | Form ada; field dan label tombol tidak tercatat | Input placeholder "Ask a question" + tombol berlabel "[Submit — label not captured verbatim]" | Observasi field dan label tombol form; ganti penanda dengan yang asli | Medium |
| 10 | Homepage | Reviews | 3 kutipan + 3 nama ("Arielle, member since 2023", "Morgan, member since 2024", "Jordan, member since 2023") | Pemasangan kutipan-nama mengikuti urutan pencantuman (kutipan 1 → Arielle, dst.) — pemetaan eksplisit tidak terverifikasi | Verifikasi pasangan kutipan-nama yang benar di situs asli | Medium |
| 11 | Homepage | Tab "Built for your whole financial life." + tab 1–3 | Tiap tab kemungkinan punya visual/gambar pendamping | Panel tab hanya berisi judul + deskripsi + panel gradien kosong (visual tidak tercatat) | Observasi visual tiap tab dan ganti panel gradien dengan deskripsi/pengganti yang sesuai | Medium |
| 12 | Homepage | "This is your financial dream machine." / "We don't just show you…" / How it works | Kartu langkah/item — deskripsi tambahan mungkin ada | Hanya judul langkah/item yang tampil (deskripsi tambahan tidak tercatat) | Observasi apakah tiap kartu punya deskripsi; bila ada, tambahkan verbatim | Medium |
| 13 | Homepage | "Powered by better-for-you financial products." | Rincian produk (syarat, angka lain) mungkin ada | Hanya item yang tercatat (High-Yield Cash Account 4.00% APY + no minimum balance; Rewards; Custom card 3% rewards; Personal loans) + kalimat kartu | Observasi rincian tiap produk; bila ada teks lain, tambahkan verbatim | Low |
| 14 | Homepage | Komponen | App-store buttons ada (label/lokasi tidak tercatat); diagram "Money Map" animasi ada (isi/lokasi tidak tercatat); headline Land-book "Turn every paycheck into peace of mind. … Bills, spending, savin…" dan "It's all built for you. Just turn it on, and watch it work." ada di suatu section | Ketiganya TIDAK DIBANGUN (tidak ada lokasi/isi yang tercatat) | Observasi lokasi + isi ketiganya; bangun sesuai hasil observasi | Medium |
| 15 | Semua halaman | Tautan CTA | Tujuan top bar, tombol "Get SyncHarbor House", "Get started today", "Get started free", "Start free trial" tidak tercatat | "Get SyncHarbor House" dan "Get started today" mengarah ke pricing.html (asumsi); "Get started free"/"Start free trial" dan menu header memakai href="#" | Verifikasi href tujuan tiap tombol/tautan di situs asli dan samakan | Low |
| 16 | Semua halaman | Tipografi & warna | Geometric sans (nama font tidak dipublikasikan); palet Land-book verbatim; footer "dark green" tanpa hex | Font sistem (Helvetica/Arial/system-ui) sebagai pendekatan; palet Land-book dipakai verbatim; footer memakai ~#1E3B34 (perkiraan visual) | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 17 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤900px: grid jadi 1 kolom, menu disembunyikan) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: "SyncHarbor House Named one of Fast Company's Most Innovative Companies of 2025" + panah.
- Header (versi research live): logo "SyncHarbor House", menu Products / Why SyncHarbor House / Resources / Learn, "Log in" → https://syncharborhouse.example tombol "Get SyncHarbor House".
- Hero: headline "Your money, finally figured out.", copy membership verbatim, input pill "I want to focus on…" + tombol panah lingkaran hijau, frasa berotasi (18 frasa, tidak dibekukan), 5 pill tujuan "I want to… be debt free / save more / build wealth / make money work / retire early", avatar stack "Trusted by 12,000+ members", laurel "4.9 | Excellent (2025)" dan "MONEY APP OF THE DAY".
- "Featured in": Forbes, The New York Times, TechCrunch, Fortune, Bloomberg, Yahoo Finance, Fast Company, Business Insider, TIME, WSJ — tampil dua kali seperti di aslinya.
- "Built for your whole financial life.": 5 tab bernomor dengan panah, tab switching (bukan accordion), semua judul + deskripsi verbatim.
- "Powered by better-for-you financial products.": High-Yield Cash Account "4.00% APY" + "no minimum balance", Rewards, Custom card "3% rewards", Personal loans, kalimat "Everyday spending is easy. Smart rewards for the things you love. A new kind of credit card designed around your life."
- Tab 1–3: "Your money is organized." / "Your goals get a plan." / "Your future starts now." + deskripsi verbatim, tab switching.
- Reviews: "4.9" stars, "700+ member reviews", 3 kutipan verbatim + 3 nama "member since 2023/2024".
- "This is your financial dream machine.": 3 kartu langkah verbatim.
- "We don't just show you what to do. We make it happen." + 3 item verbatim + "Never stress again."
- How it works: 4 langkah verbatim.
- Pricing teaser: "Free for 3 months, then $10/mo with annual billing" + "Your money, finally figured out."
- Testimonial: "I paid off $15,000 in credit card debt in 11 months." — Arielle, member since 2023.
- Founder: "No one should have to worry about money." — Anthony Denaro, SyncHarbor House Founder & CEO.
- FAQ: 7 pertanyaan verbatim, model accordion.
- CTA: "Your money, finally figured out." + "Get started today" + "3-month free trial".
- Pricing: "Free for 3 months, then $10/mo with annual billing.", Free "$0 forever" ("For a taste of SyncHarbor House."; High-Yield Cash Account, Spending insights, Goals & budgets; "Get started free"), Premium "$999/year or $250/quarter" ("For the full SyncHarbor House experience."; "Everything in Free, plus:" Guide (real human), Investing, Borrowing, Planning, Protection, Rewards; "Start free trial"), "Free forever, no credit card required.", FAQ pricing 7 pertanyaan termasuk "What is a guide?" dua kali (duplikat dipertahankan, tidak dihapus).
- Footer: kolom Company, Products, Resources, Legal + "© 2025 SyncHarbor House Financial, Inc. All rights reserved."
- Yang TIDAK ADA tetap tidak ada: tidak ada loader/preloader, popup, banner cookie, newsletter, keranjang/checkout, pagination, filter/sort/search, peta, 3D, embed sosial, pengalih bahasa, toggle gelap/terang.
- Dashboard anggota di balik login (syncharborhouse.example) TIDAK dibangun — sesuai spesifikasi.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, kedua halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17 (jawaban FAQ, halaman Guidance/Save & Spend/Invest/Guides, konflik header, isi dropdown, penempatan/interval frasa berotasi, footer lengkap, form "Ask a question", pemetaan review, visual tab, app-store buttons, "Money Map", headline Land-book 1 & 4, href CTA, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: dashboard anggota di syncharborhouse.example tidak bisa direplikasi — hanya tombol "Log in" yang ditiru; membership berbayar hanya tercermin lewat harga di halaman Pricing.
- Data live: tidak ada harga/stok live yang tercatat; semua angka adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien/siluet dan mencatatnya sebagai perbedaan (item 4).
- Screenshot halaman pricing tampil putih kosong di browser observasi; teks pricing dibaca dari page text, dan urutan visual section halaman pricing tidak terverifikasi dari screenshot.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 17), bukan ditebak.
