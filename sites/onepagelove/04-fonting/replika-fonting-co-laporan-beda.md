# LAPORAN PERBEDAAN — Replika vs Situs Asli: GridRunner Lab
# URL: https://gridrunnerlab.example
# JENIS SITUS: Company profile / landing page (aplikasi font manager Mac/iPhone, satu halaman + 2 halaman sekunder)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 7 (5 Terverifikasi, 7 BELUM TERAMATI, 2 klaim lama tidak terverifikasi).
# Catatan: TIDAK ADA hex yang terlihat di situs — warna dideskripsikan sebagaimana terlihat, bukan diinventarisasi sebagai hex.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/04-fonting/gridrunner-lab/) terhadap dokumen
# spesifikasi Fase 2 (replika-fonting-co-spesifikasi.md) dan berkas observasi
# (onepagelove-research-2026-11-22.md bagian 4 GridRunner Lab + onepagelove-fase-0-batch1-2026-11-22.md
# bagian 04 GridRunner Lab), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 23 KB), changelog.html, support.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 48/48 teks kunci terkonfirmasi ada di index.html
  ("A home for your fonts.", "The font manager for people who take their letters
  seriously.", "Get GridRunner Lab for $79", "One time payment. Yours forever.",
  "Fonts / 3,012", "Fonts: 312", "Tags: 8", "Font organization, as it should be.",
  "One place for everything", "Serif One", "Sans One", "Grotesk Two",
  "Book Serif", "All your fonts, organized", "Folders, tags, and…", "Scan my Fonts",
  "Scan progress: 78%", "Syncs everywhere.", "Browse. Preview. Install.",
  "GridRunner Lab vs. Type Shelf, GlyphBase, LeftType", kedelapan nama baris tabel,
  "A one-time purchase of $79", "No subscriptions. Buy once, use forever. Mac & iPhone included",
  "Do I need GridRunner Lab if I use Type Shelf?", "© 2026 Velora 793 LLC", "Handel", "Hamburg",
  "Neue Grotesque", "Mac", "iOS", "NEW", "Install", "5.0").
- "$24.99" muncul 0 kali di build — benar, harga yang dipakai adalah $79 mengikuti
  research (Fase 1); konflik harga dicatat di spesifikasi §12 dan di laporan ini (item 12).
- Yang paling merusak kemiripan: banyak isi halaman yang TIDAK terekam dalam observasi
  (isi section "Browse. Preview. Install.", daftar fitur besar, nilai Yes/No tabel
  perbandingan, 5 dari 6 pertanyaan FAQ + semua jawaban, isi Changelog dan Support,
  3 dari 6 nama spesimen font) sehingga di replika berupa penanda, bukan isi asli;
  dan semua screenshot aplikasi diganti stand-in.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Syncs everywhere. | Screenshot asli: jendela aplikasi GridRunner Lab (gelap) di hero; tiga screenshot iPhone tinggi di section "Syncs everywhere." | Semua screenshot diganti stand-in (jendela aplikasi tiruan dari div/CSS; tiga panel iPhone hitam dengan label teks) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa screenshot asli — screenshot berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan screenshot pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Browse. Preview. Install. | Section dengan heading "Browse. Preview. Install." beserta isi (teks/gambar/komponen) | Hanya heading + penanda "[section content not captured in the observation]" | Observasi ulang section ini dan salin seluruh isinya verbatim, lalu bangun sesuai isinya | High |
| 3 | Homepage | Daftar fitur besar | "Big feature list" dengan butir-butir fitur | Hanya penanda "[big feature list — items not captured in the observation]" | Observasi ulang dan catat tiap butir daftar fitur verbatim, lalu bangun daftarnya | High |
| 4 | Homepage | Tabel perbandingan | Tabel "GridRunner Lab vs. Type Shelf, GlyphBase, LeftType" dengan nilai Yes/No per sel | Judul + nama baris benar, tapi semua sel berisi "—" dengan catatan nilai tidak terekam | Observasi ulang tabel dan catat nilai Yes/No tiap sel, lalu isi tabel | High |
| 5 | Homepage | FAQ | Accordion 6 pertanyaan dengan jawaban | Hanya pertanyaan pertama ("Do I need GridRunner Lab if I use Type Shelf?") yang asli; 5 pertanyaan lain berupa penanda dan semua jawaban berupa penanda "[answer not captured in the observation]" | Observasi ulang FAQ: catat 5 pertanyaan lain + keenam jawaban verbatim, lalu isi accordion | High |
| 6 | Changelog | Seluruh halaman | Halaman Changelog dengan isi (riwayat rilis) | Hanya heading "Changelog" + penanda isi tidak terekam | Observasi ulang halaman /changelog/ dan salin isinya verbatim, lalu bangun halamannya | High |
| 7 | Support | Seluruh halaman | Halaman Support dengan isi | Hanya heading "Support" + penanda isi tidak terekam | Observasi ulang halaman /support/ dan salin isinya verbatim, lalu bangun halamannya | High |
| 8 | Homepage | Baris spesimen font | Enam kartu spesimen, tiap nama font dalam typeface-nya sendiri | Hanya 3 nama yang asli (Handel, Hamburg, Neue Grotesque); 3 kartu lain berupa penanda "[specimen not captured]" | Observasi ulang baris spesimen dan catat 3 nama font sisanya + typeface-nya, lalu isi kartu | Medium |
| 9 | Homepage | Bento "All your fonts" | Kartu "One place for everything" berisi daftar font panjang lengkap; kartu "All your fonts, organized" dan "Folders, tags, and…" berisi isi | Daftar hanya berisi 4 nama terekam (Serif One, Sans One, Grotesk Two, Book Serif) + penanda; dua kartu lain hanya berisi penanda isi tidak terekam; judul "Folders, tags, and…" dipertahankan dengan elipsis persis seperti catatan (kemungkinan terpotong) | Observasi ulang section bento: catat daftar font lengkap + isi kedua kartu + judul lengkap kartu ketiga, lalu isi | Medium |
| 10 | Homepage | CTA akhir | Blok hitam dengan "A home for your fonts." + "Get GridRunner Lab for $79" + baris ikon aplikasi kecil | Headline + CTA benar; baris ikon berupa 6 kotak abu generik (isi ikon tidak terekam) | Observasi ulang baris ikon aplikasi kecil dan catat ikon apa saja yang tampil | Low |
| 11 | Homepage | Header / nav | Nav anchor: Features (#features), iPhone (#iphone), Pricing (#pricing), Download (App Store); tombol "Get GridRunner Lab" | Nav + tombol dibangun sesuai Fase 0; tautan "Download" dan tombol "Get GridRunner Lab" memakai href "#" karena URL App Store tidak tertangkap | Verifikasi URL App Store yang sebenarnya dan pasang href yang benar; verifikasi juga apakah header fixed saat scroll | Low |
| 12 | Homepage | Pricing — KONFLIK HARGA | Research/Fase 1 + Gallery: $79 one-time ("Get GridRunner Lab for $79", "A one-time purchase of $79"); Fase 0: one-time $24.99 / paket gratis via App Store | Build memakai $79 (mengikuti research sebagai otoritatif); "$24.99" muncul 0 kali | Cek ulang harga di situs asli DAN di App Store untuk menyelesaikan konflik: apakah harga berubah antar waktu observasi, atau harga homepage ($79) berbeda dengan harga App Store ($24.99)? Jangan ubah build sebelum konflik terverifikasi | High |
| 13 | Semua halaman | Warna & tipografi | Latar putih bersih, teks hitam, aksen oranye/biru/ungu, system sans; TIDAK ADA hex yang terlihat di situs | Replika memakai perkiraan visual (putih, hitam, abu #f4f4f4, oranye #ff7a1a, biru #2f6bff) dan stack font sistem (system-ui / Helvetica / Arial) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila nama/hex teridentifikasi dari sumber tepercaya, samakan | Low |
| 14 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤820px: nav disembunyikan, grid bento jadi satu kolom, iPhone jadi satu kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Homepage | Footer | "© 2026 Velora 793 LLC", "Changelog", "Support", "Terms", "Privacy" (+ "Press Kit" menurut Fase 0) | Semua tautan ada; "Terms", "Privacy", "Press Kit" memakai href "#" karena URL tidak tertangkap | Verifikasi URL tautan footer (Terms, Privacy, Press Kit) dan pasang href yang benar; verifikasi urutan persis tautan footer | Low |
| 16 | Homepage | Bento — Before/After | Toggle Before/After yang bisa digeser; tombol "Scan my Fonts"; progress bar "Scan progress: 78%" | Toggle draggable dibangun (drag handle menggeser panel After); tombol "Scan my Fonts" tidak memicu aksi (perilaku klik tidak terekam); progress bar statis 78% | Verifikasi perilaku klik "Scan my Fonts" di situs asli (apakah memulai animasi scan) dan samakan; verifikasi penempatan persis progress bar di dalam kartu | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "GridRunner Lab" + logo swirl hitam kiri, nav Features / iPhone / Pricing / Download, tombol pill gelap "Get GridRunner Lab" kanan.
- Hero: pills "Mac" dan "iOS", headline "A home for your fonts.", subhead "The font manager for people who take their letters seriously.", baris "Get GridRunner Lab for $79 — One time payment. Yours forever.", stiker oranye "NEW" dan stiker biru "Install" yang tumpang tindih pada screenshot.
- Baris spesimen: 6 kartu; 3 nama terekam tampil dalam gaya typeface-nya (script Handel, blackletter Hamburg, grotesque Neue Grotesque).
- Headline strip: "Font organization, as it should be." + pill hitam kecil "NEW".
- Bento "All your fonts": kartu "One place for everything" (daftar font terekam verbatim), "All your fonts, organized", "Folders, tags, and…" (elipsis dipertahankan, tidak "dilengkapi"), kartu hitam Before/After dengan toggle yang bisa digeser (bukan toggle on/off), tombol "Scan my Fonts", progress bar "Scan progress: 78%", kartu statistik "Fonts / 3,012 / Fonts: 312 / Tags: 8" (duplikasi label "Fonts" dipertahankan, tidak "diperbaiki").
- "Syncs everywhere.": heading + tiga panel iPhone tinggi (App Store rating 5.0, "Type", "Collections").
- "Browse. Preview. Install.": heading ada (isi berupa penanda — lihat item 2).
- Tabel perbandingan: judul dan kedelapan nama baris verbatim (nilai sel berupa penanda — lihat item 4).
- Pricing: "A one-time purchase of $79" + "No subscriptions. Buy once, use forever. Mac & iPhone included" — harga $79, bukan $24.99 (lihat item 12).
- FAQ: model accordion (klik untuk buka, sisanya tersembunyi) — bukan semua tampil sekaligus; pertanyaan pertama verbatim.
- CTA akhir: blok hitam gelap, "A home for your fonts." + "Get GridRunner Lab for $79" + baris ikon aplikasi kecil.
- Footer: "© 2026 Velora 793 LLC", "Changelog", "Support", "Terms", "Privacy", "Press Kit".
- Arsitektur: satu halaman utama + 2 halaman sekunder (Changelog, Support) dengan header/footer yang sama; bukan satu halaman panjang.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, form, popup, banner cookie, newsletter, login, keranjang, checkout, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
17. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final — terutama untuk menyelesaikan konflik harga (item 12) dan konflik latar Fase 0 ("Latar gelap dengan aksen pink" vs research "clean white background").
18. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14, 15, 16 (isi section, daftar fitur, nilai tabel, FAQ, isi Changelog/Support, spesimen, isi bento, ikon CTA, URL App Store/footer, layout tablet/mobile, perilaku tombol scan).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: rating App Store 5.0 adalah nilai yang tercatat saat observasi 22 Nov 2026 — di replika nilainya adalah snapshot observasi, bukan live.
- Foto/screenshot berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Konflik harga $79 (research/Gallery) vs $24.99 + paket gratis (Fase 0) TIDAK diselesaikan diam-diam: build memakai $79 mengikuti research sebagai otoritatif, dan konflik dicatat di spesifikasi §12 serta laporan ini (item 12) untuk dicek ulang di situs asli.
- Konflik latar (Fase 1: putih bersih vs Fase 0: gelap dengan aksen pink) juga tidak diselesaikan diam-diam: build mengikuti Fase 1 (putih), konflik dicatat di spesifikasi §12.
