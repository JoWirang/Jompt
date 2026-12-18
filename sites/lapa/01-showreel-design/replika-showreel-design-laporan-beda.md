# LAPORAN PERBEDAAN — Replika vs Situs Asli: Signal Press Studio
# URL: https://signalpressstudio.example
# JENIS SITUS: Marketplace / direktori (direktori kurasi Signal Press Studio motion-design)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live 23 Nov 2026 (8 gerakan terdokumentasi, 4 belum teramati) — hero auto-advance dan pergantian slide klik terverifikasi; klaim video hero/grid diputar TIDAK terverifikasi (semua video grid "Unable to play media.", tidak ada reel yang main di homepage di sesi ini); hover kartu tanpa perubahan terlihat, scroll tanpa pinned/parallax, tanpa preloader.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/01-showreel-design/showreel-design/) terhadap
# dokumen spesifikasi Fase 2 (replika-showreel-design-spesifikasi.md) dan berkas sumber
# (lapa-research-2026-11-22.md §1 dan lapa-fase-0-batch1-2026-11-22.md §1), termasuk
# parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 19 KB), showreels.html (halaman All, 13 KB),
  detail.html (detail "Art Graft Reel 2026", 8 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di build
  ("Art Graft Reel 2026", "#1 Most Watched", "Latest showreels", "Latest launch
  videos", "Latest logo animations", "Site Index", "Signal Press Studio", "DES1GN",
  "Branding 27", "Design 7", "Fashion 6", "Film 11", "3D 31", "Motion 1",
  "Stop Motion 5", "Submit Signal Press Studio", "Discover", "Launch Videos",
  "Logo Animations", "Every week, we add fresh inspiration", "262 showreels",
  "By Year"). "Industry & Sound" tampil sebagai "Industry &amp; Sound" di source
  HTML — itu escaping HTML yang benar, teks render-nya "Industry & Sound".
- Yang paling merusak kemiripan: isi kartu/daftar yang tidak tercatat di observasi
  (hanya satu judul Signal Press Studio yang diketahui: "Art Graft Reel 2026") sehingga grid dan
  daftar memakai penanda "[title not recorded in observation]"; dan video/thumbnail
  asli diganti panel stand-in gelap (berhak cipta).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, All | Hero, grid kartu, daftar | Video/thumbnail asli (frame reel motion-design berhak cipta) | Semua video diganti panel gelap/gradien bertuliskan "VIDEO STAND-IN" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa video asli — video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan frame pengganti berlisensi bebas yang paling mirip, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Latest showreels (grid) | Kartu-kartu Signal Press Studio dengan judul, kategori, dan style tag asli | Hanya kartu "Art Graft Reel 2026" yang berjudul asli; 5 kartu lain berjudul "[title not recorded in observation]" dengan tag placeholder (Branding · 3D, Design · Motion, dst.) | Observasi ulang homepage dan salin tiap judul kartu + category + style tag verbatim, lalu ganti kartu placeholder | High |
| 3 | Homepage | Latest launch videos; Latest logo animations | Daftar dengan judul/item asli | Masing-masing 3 baris "[title not recorded in observation]" | Observasi ulang kedua daftar dan salin judul + pola tampilannya, lalu ganti baris placeholder | High |
| 4 | Detail | Halaman Signal Press Studio individual | Isi halaman detail asli (deskripsi, kredit, metadata, posisi tautan PortfolioHub/ReelHost/VideoTube) | Hanya judul "Art Graft Reel 2026", badge "#1 Most Watched", pill "▶ Watch", dan tautan PortfolioHub/ReelHost/VideoTube bertanda href "#" | Observasi ulang satu halaman detail dan salin isinya verbatim (termasuk URL eksternal kreator), lalu bangun ulang halaman detail | High |
| 5 | Homepage, All, Detail | Footer — Site Index | Nama tautan di tiap kelompok (Style, Industry & Sound, By Year), copyright, legal, kontak | Kelompok Style dan Industry & Sound diisi ulang dengan nama kategori sidebar yang tercatat (bukan nama tautan footer yang terverifikasi); By Year "[years not recorded in observation]"; tanpa copyright/legal/kontak | Observasi ulang footer dan salin nama tautan tiap kelompok + baris copyright/legal verbatim | Medium |
| 6 | Semua halaman | Tema default | KONFLIK CATATAN: research Lapa "white background, black text"; Fase 0 "situs default tema gelap" | Replika mengikuti Fase 0: default gelap, toggle ke terang (putih/hitam sesuai research) | Cek ulang di situs asli tema apa yang tampil saat load pertama, lalu samakan default replika | Medium |
| 7 | Semua halaman | Sidebar — toggle tema | KONFLIK CATATAN: Fase 0 "tombol tema bulan/matahari di bar atas"; research menempatkannya di sidebar | Replika menampilkan tombol tema di KEDUA tempat (sidebar dan bar atas) — ini kompromi, bukan hasil observasi | Cek ulang posisi persis tombol tema; hapus tombol yang tidak ada di aslinya | Medium |
| 8 | Homepage | Hero carousel | Slide-slide carousel selain "Art Graft Reel 2026" (judul, jumlah slide, urutan, auto-play atau tidak) | 3 slide; slide 2–3 berjudul "[hero reel title not recorded in observation]"; tanpa auto-play | Observasi ulang carousel (jumlah slide, judul tiap slide, auto-play), lalu samakan | Medium |
| 9 | Homepage, All | Filter pills | Perilaku filter persis (multi-pilih? reset?); nilai count selain yang tercatat ("etc.") | Klik satu pill menyaring grid; pill "All" mereset; nilai count "etc." tidak ditampilkan; kartu tanpa tag tercatat (mis. "Art Graft Reel 2026") tersembunyi saat filter aktif | Observasi ulang perilaku filter dan semua nilai count, lalu samakan | Medium |
| 10 | Semua halaman | Pencarian ⌘K | Tampilan UI pencarian asli (overlay/panel/halaman), placeholder, perilaku hasil | Tombol "Search ⌘K" membuka baris input di atas grid yang menyaring kartu; ⌘K/Ctrl+K fokus ke input, Esc menutup | Observasi ulang UI pencarian asli dan samakan tampilannya | Medium |
| 11 | Semua halaman | Halaman yang tidak dibangun | Logo Animation /logo-animation/, Resources /resources/, About /about/, Submit /about/#submit | Tautan About/Submit/Resources/Logo Animations bertanda href "#" (halaman tidak dibangun di pass ini, sesuai Fase 0: replikasi dulu homepage + All + satu detail) | Bangun halaman /logo-animation/, /resources/, /about/ (+ Submit) dari observasi masing-masing halaman | Medium |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤900px: sidebar 200px, grid 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi & layout | Berat font, ukuran relatif, jarak baris, lebar maksimum, padding sisi, jarak antar-section | Sans-serif (humanist sans + fallback) dengan berat/size perkiraan; radius kartu ~12px dan posisi panah/dash hero adalah perkiraan | Observasi ulang dan samakan nilai tipografi/layout yang terukur | Low |
| 14 | Semua halaman | Warna | Hex adalah perkiraan visual dari deskripsi (White/Black) | Replika memakai hex perkiraan (~#0E0E0E gelap, #FFFFFF terang, dst.) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar kiri fixed: logo "Signal Press Studio" di atas "DES1GN", nav "Discover" / "Launch Videos" /
  "Logo Animations", "About", "Submit", pencarian "⌘K", toggle gelap/terang, pill hitam
  "Submit Signal Press Studio".
- Hero: panel video hitam rounded ~16px, "Art Graft Reel 2026", badge "#1 Most Watched",
  pill "▶ Watch", panah prev/next bulat, dash progress indicators, carousel tablist —
  prev/next dan dash berfungsi.
- Filter pills dengan count verbatim: "Branding 27", "Design 7", "Fashion 6", "Film 11",
  "3D 31", "Motion 1", "Stop Motion 5", dikelompokkan Industry dan Style; klik pill
  menyaring grid.
- Judul section verbatim: "Latest showreels", "Latest launch videos",
  "Latest logo animations", "Site Index" dengan kelompok "Style", "Industry & Sound",
  "By Year".
- Angka snapshot: "262 showreels", "15 added this week", "Every week, we add fresh inspiration".
- Arsitektur banyak halaman dipertahankan: homepage + All (/showreels/) + satu detail
  Signal Press Studio, dengan navigasi antar-halaman yang berfungsi.
- Yang TIDAK ADA tetap tidak ada: tidak ada pricing, keranjang, checkout, login/paywall,
  popup, banner cookie, newsletter, audio, peta, 3D, atau embed sosial di homepage.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini.
    Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 12 (isi kartu dan
    daftar, isi halaman detail, isi footer, tema default dan posisi toggle, slide hero,
    perilaku filter dan pencarian, layout tablet/mobile).
17. Bangun halaman /logo-animation/, /resources/, /about/ (+ Submit) bila masuk ruang
    lingkup berikutnya (item 11).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jumlah 262 Signal Press Studio / 15 ditambahkan minggu ini dan hero reel berputar
  adalah snapshot saat observasi 22 Nov 2026; di replika ditampilkan sebagai teks
  snapshot yang sama, bukan nilai live.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan
  mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan
  dicatat sebagai perbedaan (item 12), bukan ditebak.
- Perbandingan berdampingan live TIDAK dilakukan di pass ini (item 15).
