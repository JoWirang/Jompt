# LAPORAN PERBEDAAN — Replika vs Situs Asli: Northstack Two
# URL: https://northstacktwo.example
# JENIS SITUS: SaaS/dashboard (library / alat riset inspirasi desain)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 28 (homepage) — 11 gerakan terdokumentasi, 6 belum teramati; auto-cycle ikon headline, klik "Show next icon" (slot pertama saja), nav blur saat scroll, section fade/reveal, dan footer icon-drop terverifikasi; tidak ada klaim lama yang dibantah.
# OVERLAP: northstacktwo.example juga Gallery B #3 — replika ini dibuat sebagai Gallery #11.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/11-northstacktwo/northstacktwo-com/) terhadap dokumen spesifikasi
# Fase 2 (replika-northstacktwo-com-spesifikasi.md) dan berkas observasi
# (lapa-research-2-2026-11-22.md, "## 1. NORTHSTACK TWO") + Fase 0
# (lapa-fase-0-batch2-2026-11-22.md, "## 1. Northstack Two"), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 16 KB), pricing.html (15 KB), explore.html (11 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di build
  ("Where", "teams like yours find design inspiration",
  "1,200 iOS, Android & Web apps", "Rp160,000", "Rp240,000", "Rp256,000",
  "Rp384,000", "Rp6,384,000", "Drop Staynest", "Drop Lingowl", "Drop Soundly",
  "Trusted by world-class teams", "Browse. Build. Ship", "Save 33%",
  "What is Northstack Two?", "How do I cancel my subscription?",
  "We use cookies to improve your experience",
  "Find inspiration from the world's best apps",
  "Search flows, elements, and design systems", "Show next icon",
  "Most popular", "Health & Fitness", "For individual designers.",
  "For teams of 2+.", "For large teams with specific requirements.",
  "Talk to sales", "No credit card required.", "40% off MCP add-ons",
  "50% off Finance+ add-on").
- Yang paling merusak kemiripan: isi Customers section dan "Finance+" section di
  homepage tidak terekam verbatim (hanya penanda section di replika), screenshot
  aplikasi dan logo brand diganti stand-in berlabel (berhak cipta), dan halaman
  Explore dibangun dari pola homepage karena tidak diobservasi terpisah.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Customers section | Section ada dengan isi (heading/teks/testimoni/logo) | Hanya heading "Customers" + penanda "[Content not captured verbatim in observation]" | Observasi ulang homepage, salin isi Customers section verbatim, lalu bangun section-nya | High |
| 2 | Homepage | "Finance+" section | Section ada dengan isi | Hanya heading "Finance+" + penanda "[Content not captured verbatim in observation]" | Observasi ulang homepage, salin isi Finance+ section verbatim, lalu bangun section-nya | High |
| 3 | Homepage + Explore | Library preview / Explore | Screenshot ponsel asli aplikasi (Staynest, Lingowl, Revolta, ViewTube, dll.) | Placeholder gradien berlabel dengan nama aplikasi (stand-in) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa screenshot asli — screenshot berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan screenshot pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 4 | Homepage | Logo strip | Logo asli 12 brand (Halden, Rivo, Soundly, Metaform, Wiseport, Brexa, Vertex, Dashly, Notebook, Monza, Intercross, Striper) | Nama brand sebagai teks wordmark abu-abu | Pakai logo brand asli bila berlisensi, atau wordmark teks seperti sekarang — catat tetap sebagai perbedaan | Medium |
| 5 | Explore | Seluruh halaman | Halaman /explore dengan isi sendiri | Dibangun dari pola library preview homepage (§7.4); ada catatan penanda di atas halaman | Observasi langsung https://northstacktwo.example salin isi verbatim, lalu bangun ulang halaman ini | High |
| 6 | Pricing | Kartu paket — pemetaan fitur | Fitur ditampilkan per paket (pemetaan spesifik) | Daftar fitur gabungan ditampilkan di tiap kartu (Pro, Team, Enterprise, Finance+) dengan catatan "Per-plan feature mapping was not verified"; kartu Free memakai penanda "[Per-plan feature list not verified]" | Observasi ulang halaman Pricing, catat fitur tiap paket satu per satu, lalu perbaiki kartu | Medium |
| 7 | Pricing | FAQ | 7 pertanyaan + jawaban lengkap | 7 pertanyaan sebagai accordion tertutup; jawaban ditandai "[Answer not verified — the FAQ answers were not opened during observation.]" | Buka tiap jawaban FAQ di situs asli, salin verbatim, lalu isi accordion | Medium |
| 8 | Pricing | Free plan | Harga Free (kemungkinan Rp0 / gratis — TIDAK terverifikasi) | Harga ditandai "[Price not captured in observation.]" | Observasi ulang halaman Pricing, catat harga Free bila tampil; jangan dikarang | Medium |
| 9 | Pricing | Finance+ | Harga quarterly Finance+ | Harga quarterly tidak ditampilkan; toggle Quarterly menampilkan catatan "[quarterly price not captured]" | Observasi ulang halaman Pricing dalam mode Quarterly, catat harga Finance+ | Low |
| 10 | Homepage | Hero — slot ikon brand | Dua slot ikon brand inline; pada capture pertama satu blank, satu menampilkan ikon Staynest; keadaan akhir kedua slot tidak terverifikasi | Slot 1 = placeholder kosong (sesuai capture pertama), slot 2 = ikon Staynest; siklus "Show next icon" memakai Staynest, Lingowl, Soundly, Revolta, ViewTube (nama dari catatan lain) | Observasi ulang hero sampai kedua slot terisi; catat set ikon siklus yang sebenarnya, lalu samakan | Medium |
| 11 | Homepage | Footer — kolom Product / Browse / MCP / Company | Daftar tautan di tiap kolom | Hanya judul kolom + penanda "[Links not captured verbatim in observation.]" | Observasi ulang footer, salin tiap tautan + href-nya, lalu isi kolom | Medium |
| 12 | Semua halaman | Header — menu atas | Menu atas (observasi detail: Explore, MCP, Customers, Pricing; Fase 0 mencatat Browse, Library, Blog, Customers, Pricing, MCP) | Mengikuti observasi detail (Explore, MCP, Customers, Pricing); konflik dicatat di spesifikasi §12 | Cek ulang menu atas di situs asli dan samakan; bila menu Fase 0 yang benar, perbaiki | Medium |
| 13 | Semua halaman | Tipografi | Headline sans-serif geometris bold; Gallery mencantumkan typeface "geometric sans" | Font sistem (Helvetica/Arial/Segoe UI) sebagai pendekatan; nama "geometric sans" hanya dicatat, tidak dipakai sebagai font web | Bila font geometric sans tersedia secara sah, pakai; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 14 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: menu disembunyikan, grid 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "Northstack Two", menu "Explore" / "MCP" / "Customers" / "Pricing", "Sign in", pill hitam "Join for free" (mengikuti observasi detail; konflik menu dicatat di item 12).
- Hero: headline "Where [brand icon] teams like yours find design inspiration." dengan dua slot ikon inline; subcopy lengkap verbatim ("The world's largest mobile & web design reference library, featuring over 1,200 iOS, Android & Web apps. Use Northstack Two to find inspiration, save favorites, build collections, and explore patterns."); tombol "Join for free" (hitam) dan "See plans →" (abu muda); pencarian "Search iOS, Android & Web flows"; tombol "Show next icon"; animasi blur/fade-in saat load.
- Logo strip: label "Trusted by world-class teams" + 12 nama brand berurutan (Halden, Rivo, Soundly, Metaform, Wiseport, Brexa, Vertex, Dashly, Notebook, Monza, Intercross, Striper).
- Library preview: tab "iOS" / "Web", sub-tab "Latest" / "Most popular" / "Top rated" / "Animations", tombol "Filter", 10 chip kategori berurutan ("Food & Drink", "E-commerce", "Social", "Finance", "Health & Fitness", "Music", "Communication", "Education", "Travel", "Entertainment"), screenshot ponsel termasuk Staynest, Lingowl, Revolta, ViewTube.
- MCP section: heading "Browse. Build. Ship — with your favorite AI tools.", teks "Use the MCP server to bring design reference into your tools, your editor, and your agents.", tombol "Browse the MCP directory" dan "Get started".
- Final CTA: "Find inspiration from the world's best apps" + "Get started — it's free" dan "See plans".
- Footer: tagline "Search flows, elements, and design systems, and connect your favorite AI tools", kolom Product / Browse / MCP / Company, wordmark interaktif "Drop app icons into Northstack Two" dengan tombol "Drop Staynest", "Drop Lingowl", "Drop Soundly" (klik menjatuhkan ikon ke wordmark).
- Cookie banner: gelap, kiri-bawah, teks "We use cookies to improve your experience. By continuing to browse, you agree to our cookie policy." + tombol "Accept" / "Deny" (klik menutup banner).
- Pricing: toggle "Yearly" (terpilih) / "Quarterly" + label "Save 33%"; Pro "Rp160,000/month billed yearly" (quarterly Rp240,000, dicoret saat Yearly); Team "Rp256,000/member/month billed yearly" (quarterly Rp384,000); Enterprise "Custom" + "For large teams with specific requirements." + "Talk to sales"; Finance+ "Rp6,384,000/month billed yearly" + "For fintech teams, with Finance+ as an add-on"; Free "No credit card required."; harga dalam Rupiah apa adanya (bukan konversi); FAQ 7 pertanyaan sebagai accordion tertutup.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader/preloader, tidak ada form, tidak ada popup/modal selain cookie banner, tidak ada video/audio/peta/3D, tidak ada pengalih bahasa, tidak ada toggle gelap/terang, tidak ada pagination/load more/infinite scroll, tidak ada tab "Android" di library preview.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 14 (isi Customers & Finance+, halaman /explore, pemetaan fitur per paket, jawaban FAQ, harga Free & quarterly Finance+, slot ikon hero, tautan footer, menu atas, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall (aplikasi/library Northstack Two, "Log in / Try for free") tidak bisa direplikasi penuh — hanya tampilan luarnya; halaman Customers (/customers), MCP (/mcp), Blog, Library, Browse Flows tidak dibangun di pass ini.
- Data live: harga adalah snapshot saat observasi (22 Nov 2026, locale Rupiah) — bukan live; library aplikasi/flow adalah konten dinamis yang hanya bisa jadi snapshot.
- Foto/gambar berhak cipta (screenshot aplikasi, logo brand, ikon aplikasi) tidak disalin mentah — replika memakai stand-in berlabel dan mencatatnya sebagai perbedaan (item 3, 4).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
