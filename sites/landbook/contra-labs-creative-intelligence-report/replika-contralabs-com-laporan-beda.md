# LAPORAN PERBEDAAN — Replika vs Situs Asli: Monograph Lab
# URL: https://monographlab.example
# JENIS SITUS: Blog / media — halaman laporan riset interaktif (SATU halaman laporan panjang di dalam situs induk multi-page)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live 23 Nov 2026 — 15 baris (6 Terverifikasi, 9 BELUM TERAMATI, 0 TIDAK terverifikasi): sekuens intro hero berwaktu, hero pinned + globe foto portrait, dan tab "Portfolio Projects" terverifikasi; 11 video tetap "Unable to play media."; nilai chart "0.0%"/"$0" dicatat sebagai count-up/bar-fill yang belum berjalan, bukan chart yang salah.
# Catatan: hex adalah perkiraan visual (palet disalin verbatim dari halaman detail Land-book).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/20-creative-intelligence-report/contralabs-com/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-contralabs-com-spesifikasi.md) dan kedua berkas
# observasi (landbook-research-2-2026-11-22.md bagian 10 dan
# landbook-fase-0-batch2-2026-11-22.md bagian 10), termasuk parse HTML dan pengecekan string
# verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan
# di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah
# (item 13). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: contralabs-com/index.html (satu halaman laporan, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Creative Monograph Lab Report 2026", "The state of creative work in the age of AI.",
  "We surveyed 2,000+ creative professionals to understand how AI is changing the way we work.",
  "AI is now a daily tool.", "Creativity is still human.", "Speed is up, quality is contested.",
  "New roles are emerging.", "The best teams blend AI and craft.", "78% use AI daily",
  "64% say AI improves their work", "52% worry about originality",
  "We surveyed 2,000+ creative professionals across 40 countries between January and March 2026.",
  "Use AI for speed, humans for taste.", "Build new skills.", "Protect originality.",
  "Enter your email", "Download the report", "© 2026 Monograph Lab Labs").
- Yang paling merusak kemiripan: (1) video latar hero tidak bisa diputar di observasi
  (semua screenshot berupa bidang teal solid), sehingga replika memakai placeholder teal —
  tampilan visual hero yang sebenarnya tidak terverifikasi; (2) KONFLIK angka survei
  (2,000+ di research vs 150k+ / 2M+ network di Fase 0) dan 13 chart Fase 0 yang isinya
  tidak tercatat — replika menampilkan versi research dan menandai versi Fase 0
  tanpa mengarang angka.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Laporan | Hero | Background video (dark teal/green), gerak/parallax menurut Land-book; di browser observasi tidak pernah melukis (11 video "Unable to play media", screenshot bidang teal solid) | Bidang teal statis (placeholder) dengan judul di atasnya, tanpa video | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa video asli — video berhak cipta / tidak bisa diputar di observasi. Bila video asli diperoleh dan bisa diputar, ganti placeholder dengan video tersebut | High |
| 2 | Laporan | Seluruh halaman — angka survei | KONFLIK: research mencatat "2,000+ creative professionals surveyed" (dan methodology "across 40 countries between January and March 2026"); Fase 0 mencatat "150k+ creative professionals; 2M+ network" | Replika menampilkan versi research (2,000+) di hero, stats band, dan methodology; versi Fase 0 (150k+ / 2M+ network) ditampilkan sebagai catatan konflik yang ditandai, bukan sebagai angka utama | Observasi ulang situs asli dan tentukan angka mana yang benar (atau apakah keduanya benar untuk hal yang berbeda); samakan replika dengan hasil verifikasi | High |
| 3 | Laporan | Charts | 13 chart menurut Fase 0, masing-masing dengan kontrol "About this chart", "Download image", "Share on X/LinkedIn" dan tab (Paid vs Portfolio Projects; disiplin Brand/Graphic/Video/Motion/Product/Web Design/Web Development/Marketing; LLM/Image/Video/Audio/Coding/Native-creative-tools; Earnings) | Replika membangun 3 chart yang angkanya tercatat di research ("AI adoption by role", "Time saved per week", "Top AI tools") dengan kontrol chart; 10 chart Fase 0 lainnya TIDAK dibangun dengan angka karangan — tab-tabnya ditampilkan sebagai kontrol UI dengan isi ditandai belum tercatat | Observasi ulang tiap chart: buka tiap chart, catat tiap nilai dan tiap tab (termasuk tab Earnings), lalu bangun chart yang belum ada. Jangan mengarang angka | High |
| 4 | Laporan | Charts — "Top AI tools" | Daftar alat: ChatGPT, Midjourney, Figma AI, Runway, Claude (nilai/persentase per alat tidak tercatat) | Replika menampilkan kelima nama alat sebagai daftar, tanpa nilai | Observasi ulang chart ini dan catat nilai per alat; tambahkan nilai bila terverifikasi | Medium |
| 5 | Laporan | Section laporan (Overview, Adoption, Tools & Models, Workflow, Earnings, What's Next, Conclusion) | 7 section anchor dalam halaman (menurut Fase 0) dengan isi masing-masing | Replika menampilkan blok-blok yang tercatat di research (Key findings, Stats, Charts, Methodology, What this means for you) dan mencantumkan 7 nama section sebagai anchor footer; isi tiap section laporan TIDAK diisi karangan | Observasi ulang tiap section laporan dan catat isinya verbatim; petakan ke blok replika | Medium |
| 6 | Laporan | "Download the full report" (form kedua) | Form email kedua, label "Get the full Creative Monograph Lab 2026 Report" (menurut Fase 0); field/tombol tidak dirinci terpisah | Replika memakai field "Enter your email" + tombol "Download the report" yang sama dengan form pertama | Verifikasi field/tombol form kedua di situs asli; samakan bila berbeda | Medium |
| 7 | Laporan | Hero, Charts, seluruh halaman | Tampilan visual (posisi persis elemen, ukuran font, warna per elemen, tampilan chart) — tidak terverifikasi karena semua screenshot berupa bidang teal solid | Replika memakai layout satu kolom wajar, palet Land-book verbatim (#39615A, #0C3B31, dst.), serif display + sans body | Amati situs asli di browser yang bisa memutar video / melukis halaman, lalu samakan posisi, ukuran, dan warna per elemen | Medium |
| 8 | Laporan | Header | Menu "Report" / "Methodology" / "Findings" + tombol "Download"; nav level situs menurut Fase 0: Offerings, Research, Jobs, Join network, Get the report | Replika menampilkan menu research di header dan nav Fase 0 dicatat di spesifikasi; apakah header fixed / berubah saat scroll tidak diterapkan karena tidak tercatat | Verifikasi perilaku header saat scroll dan hubungan kedua daftar nav itu di situs asli; samakan | Low |
| 8b | Laporan | Footer | Kolom Report / Company / Resources / Legal (nama kolom tercatat di research); isi tiap kolom TIDAK tercatat — Fase 0 hanya mencatat daftar datar (Creative human data, Benchmark, Research, Datasets, Jobs) dan 7 anchor section | Replika menaruh 7 anchor di kolom Report, nav situs di Company, daftar Fase 0 di Resources, dan kolom Legal kosong — penempatan per kolom ini ASUMSI, bukan hasil observasi | Observasi ulang footer dan catat isi tiap kolom; samakan penempatan | Low |
| 9 | Laporan | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: chart dan stats menumpuk, menu menyusut) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Laporan | Tipografi | Serif display + sans/mono labels; tidak ada nama font yang diterbitkan | Font sistem (Georgia/serif display + Helvetica/Arial sans) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Laporan | Warna | Hex adalah perkiraan visual dari Land-book | Replika memakai hex palet Land-book verbatim dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Laporan | Form download | Alur setelah submit (pesan sukses/error, redirect, file terunduh) tidak teramati — form tidak disubmit saat observasi | Form di replika hanya tampil (tidak di-submit, sesuai tugas); klik tombol tidak mengirim apa pun | Verifikasi alur setelah submit di situs asli (tanpa mengirim data sungguhan yang tidak diminta); samakan pesan/redirect bila teramati | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "Monograph Lab Labs", menu "Report" / "Methodology" / "Findings", tombol "Download".
- Hero: judul "Creative Monograph Lab Report 2026", sub-judul "The state of creative work in the age of AI.", copy "We surveyed 2,000+ creative professionals to understand how AI is changing the way we work.", field "Enter your email" + tombol "Download the report" (tidak di-submit).
- Key findings: kelima finding bernomor verbatim, tampil sekaligus (bukan accordion).
- Stats band: keempat statistik verbatim ("2,000+ creative professionals surveyed", "78% use AI daily", "64% say AI improves their work", "52% worry about originality").
- Charts yang angkanya tercatat: "AI adoption by role" (Designers 78%, Writers 64%, Developers 52%, Marketers 71%), "Time saved per week" (5.2 hours average), "Top AI tools" (ChatGPT, Midjourney, Figma AI, Runway, Claude).
- Methodology: kalimat verbatim "We surveyed 2,000+ creative professionals across 40 countries between January and March 2026."
- What this means for you: ketiga rekomendasi verbatim ("Use AI for speed, humans for taste.", "Build new skills.", "Protect originality.").
- Download kedua: judul "Download the full report" + form email kedua.
- Footer: "Monograph Lab Labs", kolom Report / Company / Resources / Legal, "© 2026 Monograph Lab Labs".
- Kontrol chart ("About this chart", "Download image", "Share on X/LinkedIn") dan tab-tab Fase 0 tampil sebagai kontrol UI; tab yang isinya tidak tercatat tidak diisi karangan.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga, login/paywall, popup, banner cookie, newsletter terpisah, keranjang, checkout, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".
- Arsitektur: SATU halaman laporan — tidak ada halaman situs induk yang ditambahkan.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7 (angka survei yang benar, isi 13 chart dan tiap tab termasuk Earnings, isi 7 section laporan, field form kedua, tampilan visual hero/chart) — idealnya di browser yang bisa memutar video latar halaman ini.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku. Konten gated email: hanya tampilan formnya yang direplikasi; isi laporan lengkap di balik form tidak direplikasi (dan tidak disubmit).
- Data survei adalah snapshot saat observasi (22 Nov 2026), bukan live; konflik angka dicatat apa adanya di spesifikasi section 12.
- Video latar / gambar berhak cipta tidak disalin mentah — replika memakai placeholder teal dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
