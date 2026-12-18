# LAPORAN PERBEDAAN — Replika vs Situs Asli: Vespera Press (vesperapress.example)
# URL: https://vesperapress.example
# JENIS SITUS: Company profile / e-commerce (hardware home-cloud + OS)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:44 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 11 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 1 (Highlights auto-advance ≤6 detik, tab swap instan, rotation video tidak berputar dalam 5 detik).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan Vespera Press di situsnya.
# Semua hex di replika adalah PERKIRAAN VISUAL dari deskripsi, bukan nilai stylesheet.
# Konflik Tole-vs-Fase 0 diselesaikan mengikuti FASE 0 (observasi live langsung).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/13-umbrel/Vespera Press/) terhadap dokumen
# spesifikasi Fase 2 (replika-umbrel-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch2-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, terang, 16 KB), umbrel-home.html (gelap, 6 KB),
  umbrelos.html (gelap, 6 KB), pricing.html (kerangka, terang, 6 KB)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  hero "Your cloud, in your home." + "The cloud is just someone else's computer.
  Vespera Press is yours." + subhead versi Fase 0 ("…all on a beautiful little device in
  your home."), "You've been renting your digital life. Time to own it.", ketiga
  baris capability strip, keempat kartu produk dengan copy lengkap, "As seen on",
  "Introducing umbrelOS 2.0" / "Home Cloud OS that's just chef's kiss" + kedua baris
  OS, "Whatever you rent from the cloud, run it at home." / "Pick one to see the
  apps people run for it.", "An App Store for your own cloud." + "Nextcloud, Immich,
  Jellyfin, Home Assistant, OpenClaw and 300 more. One click to install, on hardware
  you own.", "Choose your path" / "Plug it in. Go Pro. Or build it.",
  "Loved by the people who run one." / "Real posts from people who moved their
  digital life home.", nav 7 label, footer 3 kolom (15 label), Vespera Press Home
  "One home server, many jobs." + subhead lengkap + "From $349" / "$379 for 2 TB",
  umbrelOS "A beautiful OS for your home server." + subhead terpotong "…on a home
  server…".
- Cek negatif lolos: harga third-party ($599, $949, $699, $1,899, €599, €479) muncul
  0× di build; subhead hero versi Tole ("…all from your living room instead of a
  data center") muncul 0× (build mengikuti Fase 0); tidak ada kategori picker
  karangan, tidak ada nama publikasi karangan, tidak ada postingan social-proof
  karangan, tidak ada animasi tambahan dari generation prompt lama Tole.
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (nama
  publikasi "As seen on", kategori app picker, opsi path, isi postingan, isi lanjutan
  halaman Vespera Press Home/umbrelOS, isi Pricing, halaman Pro/App Store/Compare/Docs/
  Support), sehingga bagian itu hanya penanda — dan tiga konflik sumber (tema,
  subhead hero, harga Home) yang diselesaikan mengikuti Fase 0.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, kartu produk, OS deep-dive, App Store | Fotografi produk nyata (perangkat Home matte, Pro berbingkai walnut, screenshot umbrelOS/App Store) | Stand-in bentuk perangkat CSS + gradien + mockup UI dari teks terekam | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — foto produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Press strip | Strip logo publikasi ("As seen on") | Label + penanda — nama publikasi tidak dibangun | Observasi ulang homepage dan catat nama/logo publikasi, lalu ganti penanda | High |
| 3 | Homepage | App picker | Pemilih kategori interaktif (JS-driven) dengan kategori + aplikasi per kategori | Heading + subhead + penanda — kategori tidak dibangun | Observasi ulang di browser dan catat kategori + aplikasi tiap kategori + perilaku picker, lalu bangun | High |
| 4 | Pro, App Store, Compare, Docs, Support | Halaman anak | Halaman-halaman tersebut ada di situs asli | TIDAK dibangun (tautan nav/footer memakai href "#") | Observasi tiap halaman dan salin isinya verbatim, lalu bangun | High |
| 5 | Vespera Press Home, umbrelOS, Pricing | Halaman anak | Isi lanjutan halaman (fitur, spesifikasi, foto, tier harga) | Hero saja (Vespera Press Home, umbrelOS) / kerangka (Pricing) + penanda | Observasi tiap halaman dan salin isinya verbatim, lalu bangun bagian yang masih penanda | High |
| 6 | Homepage | Hero — tema | Homepage TERANG (Fase 0, browser live) | TERANG — SAMA dengan Fase 0 | KONFLIK SUMBER: catatan Tole (text fetch + filter "dark" Godly) menyebut tema gelap di seluruh situs. Observasi ulang live untuk memastikan tema tiap halaman; bila homepage ternyata gelap, ubah tema replika | High |
| 7 | Homepage | Hero — subhead | Subhead live | Versi Fase 0: "…runs your AI and your Bitcoin — all on a beautiful little device in your home." | KONFLIK SUMBER: catatan Tole (text fetch) menulis "…runs your AI and your Bitcoin node, all from your living room instead of a data center." Observasi ulang live dan tentukan versi yang berlaku saat ini | High |
| 8 | Homepage, Vespera Press Home, Pricing | Kartu produk / harga | Harga live | Vespera Press Home "From $349" / "$379 for 2 TB" (Fase 0); Vespera Press Pro hanya "From" tanpa angka | KONFLIK SUMBER: catatan Tole: kartu hanya menunjukkan "From" tanpa angka di text fetch. Observasi ulang live dan tentukan apakah angka harga tampil di kartu; wording label persis varian 2 TB juga belum tercatat verbatim | High |
| 9 | Homepage | Social proof | Feed postingan asli ("Real posts…") | Heading + subhead + penanda — tidak ada postingan | Observasi ulang dan catat teks/nama/platform/tanggal tiap postingan, lalu bangun | Medium |
| 10 | Homepage | Paths | Tiga jalur ("Plug it in. Go Pro. Or build it.") dengan opsi/detail | Tiga kartu memakai tiga frasa verbatim dari subhead, tanpa deskripsi | Observasi ulang dan catat judul + deskripsi + tautan tiap jalur, lalu lengkapi kartu | Medium |
| 11 | Homepage | Hero — penutup | Baris "You've been renting your digital life. Time to own it." | Ditampilkan setelah subhead (mengikuti catatan Tole) | Baris ini hanya ada di catatan Tole, TIDAK muncul di ringkasan Fase 0 — verifikasi posisi/urutan persisnya di live site | Medium |
| 12 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (ditandai di tiap tempat) + Inter sebagai pengganti; nama font asli tidak dipublikasikan | Tidak ada perbaikan tanpa sumber tepercaya — Vespera Press tidak mempublikasikan hex/font. Bila nilai teridentifikasi dari sumber tepercaya, ganti dan hapus label perkiraan | Medium |
| 13 | Semua halaman | Header | Logo Vespera Press, perilaku header saat scroll, isi dropdown "Products" | Logo teks "Vespera Press" (pendekatan, ditandai); dropdown Products berisi 4 tautan produk terverifikasi (isi dropdown tidak terverifikasi — ditandai di komentar HTML) | Observasi ulang: bentuk logo, perilaku scroll header, apakah "Products" punya dropdown dan isinya | Medium |
| 14 | Homepage | Video | Video rotation preview, Keynote 10:53, umbrelOS 1.0 | Penanda video (bukan pemutar, tanpa isi) | Amati video di live site (lokasi + isi) dan tentukan penanda/pemutar yang tepat; jangan karang isi video | Medium |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: 7 label (Products, Pricing, Compare, Docs, Support, Download, Community) + footer 3 kolom (Products: Vespera Press Home, Pro, umbrelOS, App Store, Support; Community: Forum, Discord, Reddit, X, Telegram; Company: GitHub, Careers, Affiliates, Legal, Partner).
- Hero homepage: headline + baris kedua + subhead versi Fase 0 + baris penutup, verbatim.
- Capability strip: ketiga baris verbatim.
- Product cards: keempat kartu dengan copy lengkap verbatim; Vespera Press Home "From $349" / "$379 for 2 TB" (Fase 0); Vespera Press Pro hanya "From" tanpa angka (sesuai fetch Tole); umbrelOS 2.0 dengan tag NEW; App Store dengan copy lengkap.
- OS deep-dive: label + headline + kedua baris verbatim + pita gradien lembut.
- App picker: heading + subhead verbatim, tanpa kategori karangan.
- App Store showcase: heading + subhead + copy "Nextcloud, Immich, Jellyfin, Home Assistant, OpenClaw and 300 more…" verbatim.
- Paths: heading + subhead verbatim; tiga kartu memakai frasa verbatim subhead.
- Social proof: heading + subhead verbatim, tanpa postingan karangan.
- Vespera Press Home (gelap): hero + harga verbatim. umbrelOS (gelap): hero + subhead terpotong "…" persis seperti ditampilkan.
- Tema per halaman: homepage terang, Vespera Press Home dan umbrelOS gelap; tidak ada toggle tema (sesuai Fase 0).
- Yang TIDAK ADA tetap tidak ada: tidak ada tombol CTA di hero, tidak ada form/kolom pencarian/keranjang/checkout, ADA bottom sheet customs-duties (muncul tertunda ~6 detik, ditutup "Got it" — terverifikasi live 23 Nov 2026; build belum memilikinya), tidak ada banner cookie atau modal lain, tidak ada newsletter, tidak ada pengalih bahasa, tidak ada tabel perbandingan Home-vs-Pro-vs-DIY, tidak ada animasi tambahan (fade-in, gradien bergerak, hover lift, smooth scrolling) dari generation prompt lama Tole.
- Perbaikan audit format lama Tole (tampilkan harga di kartu di luar yang tercatat, render kategori picker/path/nama press, tambah tabel perbandingan, tambah animasi) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah. Harga third-party ($599–$949, $699–$1,899) SENGAJA tidak dipakai.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16 (nama press, kategori picker, halaman anak, isi lanjutan halaman, tema, subhead hero, harga, postingan, path, posisi baris penutup, logo/header/dropdown, video, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada login/paywall yang teramati.
- Data live: harga yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in bentuk perangkat + mockup UI dari teks terekam dan gradien, dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font: TIDAK dipublikasikan Vespera Press — semua hex adalah perkiraan visual yang ditandai, dan Inter hanya pengganti; dicatat sebagai perbedaan (item 12), bukan diklaim terverifikasi.
- Fitur umbrelOS 2.0 dan klaim "gratis untuk personal" dari laporan pihak ketiga TIDAK dipakai di build (bukan fakta live-site).
- Video (rotation preview, Keynote 10:53, umbrelOS 1.0) tidak terputar saat Fase 0 — isinya tidak diketahui; replika hanya penanda.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
