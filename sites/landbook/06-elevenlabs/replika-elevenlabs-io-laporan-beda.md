# LAPORAN PERBEDAAN — Replika vs Situs Asli: Ledgerly House
# URL: https://ledgerlyhouse.example
# JENIS SITUS: SaaS / dashboard landing page (AI voice)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (9 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A direvisi dari inspeksi animasi Fase 2 batch 17 (23 Nov 2026) — 4 gerakan terverifikasi, 16 belum teramati (5 TIDAK terverifikasi di observasi + 11 BELUM TERAMATI); carousel tidak auto-advance, orb tidak berdenyut/berputar, tanpa fade-in/parallax di sesi ini.
# Catatan: hex yang dipublikasikan Pagefolio dicantumkan verbatim; hex lain adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/pagefolio/06-ledgerlyhouse/ledgerlyhouse/) terhadap dokumen
# spesifikasi Fase 2 (replika-ledgerlyhouse-spesifikasi.md) dan berkas observasi
# (pagefolio-research-2026-11-22.md bagian 6 + pagefolio-fase-0-batch1-2026-11-22.md
# bagian 06), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 15).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 22.882 byte), pricing.html (11.842 byte), customers.html (5.113 byte), blog.html (5.090 byte) — total 4 file HTML.
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Bringing technology to life", "Get your first month for only $1", "Sign up",
  "Characters" / "Narration" / "Conversational" / "Social Media" / "Advertisement",
  "LedgerCreative" / "LedgerAgents" / "LedgerAPI", keenam sub-tab, 18 logo "Trusted by",
  "Up to 55% off annual plans", "Claim now", "Ledger Flash 75ms", "Multilingual", "v4",
  "Aug 2023", "Sep 2026", "Ledger v4", "Safety is built in", "Moderation" /
  "Accountability" / "Provenance", "AI Communication Platform", "Talk to sales",
  "Create an AI agent", "Cookie Settings") dan di pricing.html ("Black Friday Sale:
  Save up to 55%", "Monthly billing", "Free $0/mo 10k credits", "Starter $1 first
  month $6/mo 30k", "Creator Popular $11 first month $22/mo 121k", "Pro $99/mo 600k",
  "Scale $299/mo 1.8M 3 seats", "Business $990/mo 6M 10 seats", "Enterprise Custom",
  "Compare plans", "Startup Grants", "12 months free", "33M characters").
- Sweep teks karangan: tidak ada string karangan yang terdeteksi ("Try it in your
  browser", "Welcome", "Get started", "Lorem" — 0 kemunculan).
- Yang paling merusak kemiripan: banyak isi section homepage TIDAK tercatat verbatim
  dalam observasi (teks section LedgerCreative/LedgerAgents, cerita Eldoria, snippet
  kode LedgerAPI, case study, item timeline, artikel Nov 2026, fitur paket harga,
  isi Compare plans/kalkulator/FAQ, isi halaman Customers dan Blog) — replika
  menandai semuanya dengan penanda "[Not captured verbatim]" dan TIDAK mengarang
  isi pengganti. Selain itu sampel audio tidak bisa direplikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — carousel suara | Lima orb iridescent dengan sampel audio yang bisa diputar; orb tengah terbesar dengan tombol play | Orb dibuat sebagai gradien CSS; tombol play hanya penanda — TIDAK ada audio | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa file audio asli — sampel audio berhak cipta/tidak tersedia. Perbaikan terbaik: bila sampel audio berlisensi bebas tersedia, pasang sebagai audio dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Demo text-to-speech | Textbox prefilled cerita Eldoria (teks lengkap), pemilih bahasa dan suara, tombol Play yang memutar audio | Textbox berisi penanda "[Eldoria story — text not captured verbatim…]"; pemilih bahasa/suara hanya berisi satu opsi generik ("English" / "Voice"); tombol Play hanya penanda | Observasi ulang: salin teks cerita Eldoria verbatim, catat opsi bahasa dan suara yang tersedia, lalu isi textbox dan pemilih. Jangan mengarang teks cerita | High |
| 3 | Homepage | LedgerCreative, LedgerAgents | Section platform dengan judul + teks isi + screenshot antarmuka aplikasi | Hanya nama section + penanda "[Not captured verbatim]" + stand-in gradien untuk screenshot | Observasi ulang kedua section dan salin judul + teks verbatim; ganti stand-in dengan deskripsi/pengganti screenshot yang sesuai | High |
| 4 | Customers, Blog | Seluruh halaman | Halaman /customer-stories dan /blog dengan isi lengkap | Hanya header + footer + penanda "[Content not captured verbatim]" — isi kosong | Observasi ulang kedua halaman section demi section dan bangun isinya dari catatan verbatim | High |
| 5 | Homepage | LedgerAPI | Snippet kode asli dengan tombol Copy; kartu model Ledger Flash 75ms, Multilingual, v4 | Snippet penanda generik (ditandai sebagai stand-in); kartu model hanya berisi nama tanpa deskripsi | Observasi ulang: salin snippet kode verbatim dan deskripsi kartu model, lalu isi | High |
| 6 | Homepage | Case study bertab | Case study bertab dengan judul dan isi asli | Tab berlabel generik "Case study 1/2/3" + penanda — label ini BUKAN teks situs asli | Observasi ulang: catat nama case study dan isi tiap tab, ganti label generik dengan nama asli | High |
| 7 | Pricing | Compare plans, kalkulator, FAQ | Tabel Compare plans lengkap (tab per produk), kalkulator biaya, FAQ accordion berisi | Tabel hanya berisi satu baris "[Row not captured]"; kalkulator hanya penanda; FAQ berisi 3 item dengan pertanyaan "[FAQ question not captured verbatim]" | Observasi ulang halaman Pricing dan salin baris tabel, field kalkulator, dan isi FAQ verbatim | High |
| 8 | Pricing | Kartu paket | Tiap kartu berisi daftar fitur paket | Kartu hanya berisi nama, harga, credits/seats + penanda fitur tidak tercatat | Observasi ulang dan salin daftar fitur tiap paket verbatim | Medium |
| 9 | Homepage | Timeline Research | Strip tab riwayat horizontal lengkap Agu 2023–Sep 2026, Ledger v4 terpilih | Strip hanya berisi "Aug 2023", "Sep 2026", "Ledger v4" — item di antaranya tidak tercatat | Observasi ulang strip dan catat tiap item tab beserta urutannya | Medium |
| 10 | Homepage | Safety is built in; artikel update | Teks isi Moderation / Accountability / Provenance; judul + isi artikel Nov 2026 | Hanya nama item + penanda; artikel hanya tanggal "Nov 2026" + penanda | Observasi ulang dan salin teks isi + judul artikel verbatim | Medium |
| 11 | Homepage | Header — menu | Menu header (konflik catatan: research "Products / Solutions / Pricing / Why Ledgerly House" vs Fase 0 "Products, Solutions, Resources, Customers, Enterprise, Pricing") | Replika memakai versi Fase 0 (URL terverifikasi) | Verifikasi ulang menu header di situs live dan samakan; hapus konflik di spesifikasi | Medium |
| 12 | Homepage | "Trusted by" | Logo 18 perusahaan (bentuk tampilan: marquee vs grid statis tidak tercatat) | Nama logo sebagai teks dalam flex-wrap — bentuk marquee/grid tidak direplikasi karena tidak tercatat | Verifikasi apakah logo tampil sebagai marquee atau grid statis, lalu samakan | Low |
| 13 | Pricing | Kartu Creator | Di frame capture kartu Creator tampil pucat/low-contrast | Kartu Creator tampil normal dengan badge "Popular" (tidak dibuat pucat) | Putuskan apakah tampilan pucat itu artefak capture atau gaya asli; bila gaya asli, samakan | Low |
| 14 | Semua halaman | Responsif, tipografi, warna | Layout tablet/mobile tidak teramati; nama font tidak dipublikasikan; hex di luar palet Pagefolio adalah perkiraan visual | Fallback responsif dasar (media query, menu disembunyikan di bawah 860–900 px) — layout ini ASUMSI, bukan observasi; font sistem serif/sans; hex perkiraan dari spesifikasi | Amati situs asli di viewport tablet/mobile dan samakan layout; bila nama font teridentifikasi dari sumber tepercaya, ganti; jangan klaim hex perkiraan sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Bar promo atas: "Get your first month for only $1" + "Subscribe" (dengan catatan snapshot 22 Nov 2026).
- Header: pill mengambang sticky dengan border, logo, menu Products / Solutions / Resources / Customers / Enterprise / Pricing, "Log in", pill hitam "Sign up", tombol "Contact sales".
- Hero: headline serif "Bringing technology to life" melawan body/nav sans-serif; carousel lima orb gradien iridescent sebaris, orb tengah terbesar dengan tombol play, orb samping memudar, kontrol "Previous" / "Next"; kategori suara Characters / Narration / Conversational / Social Media / Advertisement; tab tersegmentasi LedgerCreative / LedgerAgents / LedgerAPI; sub-tab AI Voice Generator / Text to Speech / Music / Speech to Text / Voice Cloning / Dubbing.
- "Trusted by": ke-18 nama logo lengkap dan berurutan.
- Banner Black Friday: "Up to 55% off annual plans" + "Claim now" + tile cover produk (stand-in gradien).
- LedgerAPI: tombol "Copy" (berfungsi menyalin snippet), kartu model Ledger Flash 75ms, Multilingual, v4.
- Timeline Research: strip tab horizontal, "Ledger v4" terpilih.
- "Safety is built in": Moderation / Accountability / Provenance.
- Footer besar: "AI Communication Platform", "Talk to sales" / "Create an AI agent", kolom tautan produk/Resources/Company sesuai catatan Fase 0, "Cookie Settings".
- Pricing: heading "Black Friday Sale: Save up to 55%", toggle LedgerCreative/LedgerAgents/LedgerAPI, dropdown "Monthly billing", ketujuh kartu paket dengan harga/credits/seats verbatim, "Creator" ditandai "Popular", "Startup Grants" 12 months free / 33M characters, FAQ sebagai accordion (bukan tampil semua).
- Yang TIDAK ADA tetap tidak ada: tidak ada loader yang tercatat, tidak ada form kontak/newsletter, tidak ada popup, tidak ada keranjang/checkout, tidak ada pengalih bahasa, tidak ada toggle gelap/terang, tidak ada peta/3D; aplikasi di balik Log in / Sign up TIDAK dibangun.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 (cerita Eldoria, teks platform, isi Customers/Blog, snippet kode, case study, Compare plans/kalkulator/FAQ, fitur paket, item timeline, isi Safety/artikel, konflik menu header).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi Ledgerly House (Log in / Sign up) TIDAK dibangun — hanya tampilan luarnya.
- Data live: harga dan promo adalah SNAPSHOT 22 Nov 2026 ("Get your first month for only $1", "Black Friday Sale: Save up to 55%", harga paket) — bukan harga live.
- Sampel audio tidak bisa direplikasi — tombol play adalah penanda (item 1, 2).
- Foto/screenshot berhak cipta (screenshot antarmuka aplikasi, tile cover produk, gambar artikel) tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
