# LAPORAN PERBEDAAN — Replika vs Situs Asli: Solstice Roasters North (solsticeroastersnorth.example)
# URL: https://solsticeroastersnorth.example (redirect ke /wx/ Global)
# JENIS SITUS: Toko online / e-commerce (rumah fashion mewah)
# Tanggal observasi: Fase 1 (the researcher): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:31 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 2 (drawer MENU kiri + hard-cut product image terverifikasi; redirect live ke /en-us/, bukan /wx/ seperti dicatat sebelumnya).
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (indeks a style index,
# via catatan the researcher), bukan dari Solstice Roasters North dan bukan dari observasi visual.
# Entri galeri Godly mengkurasi situs ini, tapi halaman detail Godly tidak bisa dibuka
# 22 Nov 2026; spesifikasi dan build mengikuti LIVE SITE SAAT INI (22 Nov 2026).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-the researcher/godly/23-maison-margiela/maison-margiela/) terhadap
# dokumen spesifikasi Fase 2 (replika-maison-margiela-spesifikasi.md) dan kedua berkas sumber
# (prompt.md the researcher + godly-fase-0-batch3-2026-11-22.md section 2), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 19). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), women.html, men.html, inside.html, about.html, product.html (5AC), fragrances.html — 7 file.
- Parse HTML: ketujuh file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  "VALIGIA – Solstice Roasters North", "VIEW THE COLLABORATION", intro hero TERPOTONG
  ("…in an exchange of des…"), "Our Gift Guide" + copy, "The Spring Summer 2027 Avant Première Collection",
  "The next Solstice Roasters North x Quiet Optic", statement "…founded on ideas of unconformity. We work as a collective.",
  "Glam Slam $2,550", "5AC $2,690", "Split-Toe Mary-Jane $1,290", copy fragrances lengkap,
  ke-14 nama Facsimile/Scentsorium, "Free standard delivery, Free returns, Contact our Client Advisors",
  jam advisor + "Call +1 555-010-0199", "Live chat", "Contact us", "Manage cookie preferences",
  "Track your order", "Delivery & pick up", "Find a boutique", "Subscribe to our newsletter",
  "Delivering to Global $/EN", "Change location", "Global [$]", nav lengkap,
  Inside "…founded on ideas of nonconformity. We work as a collective." + ABOUT/NUMERIC CODING/SHOWS/
  SOLSTICE/FOLDERS + kelima blok brand, dan paragraf pertama About lengkap.
- Cek negatif lolos: "Shop the collection" 0× (tidak ditambahkan, sesuai the editor), "United States $/EN" 0×
  (build mengikuti Fase 0: Global $/EN), "Frequently asked questions" 0× (build mengikuti Fase 0: "FAQ").
  "unconformity" hanya di index.html; "nonconformity" hanya di inside.html — keduanya dipertahankan
  sesuai halaman masing-masing.
- Yang paling merusak kemiripan: fotografi editorial/produk asli diganti stand-in gradien;
  isi section SR6/BAGS/ICONS, grid kategori WOMEN/MEN, dan detail halaman produk tidak tercatat
  sehingga hanya penanda; dan ada konflik sumber the researcher-vs-Fase 0 yang belum bisa diputus tanpa
  observasi ulang live (terutama intro hero VALIGIA yang terpotong vs lengkap).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, semua halaman | Hero, produk, editorial | Fotografi editorial full-bleed dan foto produk asli (berhak cipta, resolusi tinggi) | Stand-in gradien abu-abu dengan caption deskriptif | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — fotografi berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Hero — intro VALIGIA | KONFLIK SUMBER: Fase 0 (tampilan browser) merekam intro TERPOTONG "…in an exchange of des…"; text fetch the researcher merekam kalimat LENGKAP sampai "…making them unique records of time." | Intro TERPOTONG seperti Fase 0 ("…in an exchange of des…") — build mengikuti Fase 0 | Observasi ulang live dan tentukan apakah pemotongan Fase 0 hanya keterbatasan tampilan atau memang terpotong di situs; bila lengkap, ganti dengan kalimat lengkap the researcher | High |
| 3 | Homepage | SR6, BAGS, ICONS | Section-section tersebut ada di homepage live | Hanya judul + penanda — isi tidak dibangun | Observasi tiap section dan salin judul/copy/gambar/produk verbatim, lalu ganti penanda | High |
| 4 | WOMEN, MEN | Kategori | Grid produk kategori live (dengan filter/sort) | Hanya heading + penanda; grid, filter, urutan, jumlah item tidak dibangun | Observasi tiap halaman kategori dan salin isinya verbatim, lalu bangun gridnya | High |
| 5 | Halaman produk | Detail produk | Halaman produk live (galeri, varian, stok, deskripsi, review, terkait) | Hanya 5AC + $2,690; galeri/varian/stok/deskripsi/review hanya penanda; halaman Glam Slam dan Split-Toe Mary-Jane tidak dibangun | Observasi halaman produk live (ketiga produk) dan salin galeri/varian/stok/deskripsi verbatim, lalu bangun ketiganya | High |
| 6 | Homepage | Carousel new-in | Carousel produk Women's/Men's live (kontrol, urutan, jumlah item) | Grid statis 3 produk terekam (Glam Slam, 5AC, Split-Toe Mary-Jane); kontrol carousel tidak dibangun; pembagian Women's vs Men's tidak tercatat | Amati perilaku carousel (panah/dot/geser), urutan dan isi lengkapnya, serta mana Women's vs Men's; replikasi interaksinya bila terverifikasi | Medium |
| 7 | Homepage | Fragrances | Listing fragrances live dengan harga dan flag "Preorder" per item | Daftar 14 nama + intro + catatan footer; harga tidak ada; flag "Preorder" hanya dicatat sebagai catatan umum (penetapan per item tidak tercatat) | Observasi listing dan catat harga + flag "Preorder" per item, lalu lengkapi | Medium |
| 8 | Inside Solstice Roasters North | ABOUT, NUMERIC CODING, SHOWS, FOLDERS | Empat section live dengan isinya | ABOUT memakai blok "Our Solstice Roasters North" the researcher (atribusi halaman tidak tercatat — pendekatan); NUMERIC CODING hanya penanda; SHOWS dan FOLDERS memakai blok the researcher | Verifikasi pemetaan blok (Since 1988, Design Philosophy, Artisanal, Shows, Folders) ke section yang benar dan isi NUMERIC CODING; pindahkan/lengkapi bila salah tempat | Medium |
| 9 | Homepage | Urutan section | Urutan section live | Urutan gabungan (sintesis the researcher + Fase 0): VALIGIA → SR6 → Fragrances → BAGS → ICONS → carousel → GIFTS → SS27 → Quiet Optic → statement → Find a boutique | Verifikasi urutan relatif section Fase 0-only vs the researcher-only di live site; samakan bila berbeda | Medium |
| 10 | Semua halaman | Header | Header live (posisi wordmark, bentuk ikon search/account/wishlist/bag, perilaku saat scroll) | Wordmark tengah serif + nav teks + tautan teks Search/Account/Wishlist/Bag; perilaku scroll tidak dibangun | Amati header live (posisi wordmark, ikon, fixed/menyusut/hilang) dan samakan | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#121212, #f7f7f2, #eaeae6, #ffffff) dan nama font ("Solstice Roasters North Sans"/"Solstice Roasters North Serif") dari INDEKS PIHAK KETIGA (a style index), bukan dari Solstice Roasters North/stylesheet; font di replika memakai Georgia/Helvetica generik | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Homepage | GIFTS, SS27, Quiet Optic | Section live dengan isi | "Our Gift Guide" hanya judul + copy; SS27 dan Quiet Optic hanya judul + penanda | Observasi dan salin isi ketiga section verbatim, lalu ganti penanda | Medium |
| 13 | Homepage, footer | Find a boutique | Pencari butik live (peta/daftar/form) | Hanya judul + penanda di homepage; hanya tautan di footer | Observasi alur pencari butik dan bangun sesuai yang teramati | Medium |
| 14 | Semua halaman | Footer — locale | Pemilih negara/mata uang lengkap (50+ negara per benua) | Hanya contoh per benua + "and others" + "Global [$]" seperti tercatat; daftar lengkap tidak dibangun | Observasi dan salin daftar negara/mata uang lengkap per benua | Medium |
| 15 | Semua halaman | Footer — Client Care | Blok care storefront Global (jam advisor Global) | Jam advisor US (EST) + "Call +1 555-010-0199" per the researcher; jam Global tidak tercatat | Verifikasi jam advisor dan nomor telepon storefront Global; ganti bila berbeda | Medium |
| 16 | Semua halaman | Account | Dialog sign-in live (label field/placeholder persis) | Dialog dengan field email/password generik + "Create an account"; label persis ditandai tidak tercatat | Amati dialog live dan salin label/placeholder persis | Low |
| 17 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: grid 1 kolom, footer 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 18 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark "Solstice Roasters North", tautan SR6, HOME, WOMEN, MEN, BAGS, GIFT GUIDE, INSIDE Solstice Roasters North, GIFTING FOR HER; search, account, wishlist, bag.
- Hero: judul "VALIGIA – Solstice Roasters North", CTA "VIEW THE COLLABORATION", intro TERPOTONG seperti Fase 0.
- Gift Guide: judul + copy lengkap verbatim. SS27 Avant Première dan Quiet Optic: judul verbatim.
- Solstice Roasters North statement: "We are a Valmarin haute couture House founded on ideas of unconformity. We work as a collective." (ejaan "unconformity" dipertahankan, tidak "diperbaiki").
- Fragrances: intro listing lengkap + ke-14 nama Facsimile/Scentsorium + catatan "Free standard delivery, Free returns, Contact our Client Advisors".
- Carousel new-in: tiga produk + harga snapshot (Glam Slam $2,550, 5AC $2,690, Split-Toe Mary-Jane $1,290).
- Inside: H1 + intro "nonconformity" + empat nama section + kelima blok brand.
- About: H1 + paragraf pertama lengkap verbatim (termasuk "the four stitches; Bianchetto; upcycling; Replica").
- Footer: Client Care (jam US, telepon, live chat, 7 tautan), Support (5 tautan), Social (5 tautan), "Delivering to Global $/EN" + "Change location" + contoh negara per benua + "Global [$]", newsletter "Subscribe to our newsletter" (email + Subscribe).
- Tema terang; tidak ada toggle gelap/terang; tidak ada video/audio/peta/3D; tidak ada testimonial.
- Yang TIDAK ADA tetap tidak ada: tidak ada tombol filled, tidak ada input pencarian di pemilih locale, tidak ada tanggal di flag "Preorder", tidak ada tautan "Shop the collection", tidak ada popup/banner cookie.
- Perbaikan audit format lama the researcher (tambah "Shop the collection", tambah search di pemilih negara, tambah tanggal preorder, tambah underline/focus ring) SENGAJA tidak diterapkan — aturan the editor: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
20. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
21. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18 (intro hero, isi section, grid kategori, detail produk, carousel, fragrances, Inside, urutan, header, boutique, locale, jam Global, dialog Account, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik sign-in (Account): isi tidak teramati, tidak dibangun; hanya keberadaan dialog yang direplikasi.
- Data live: harga/stok adalah snapshot observasi 22 Nov 2026, bukan nilai live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien dengan caption deskriptif, dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font adalah third-party reported (a style index, via catatan the researcher) — bukan nilai dari Solstice Roasters North atau stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 17), bukan ditebak.
- Konflik sumber the researcher-vs-Fase 0 (intro hero, ejaan unconformity/nonconformity, label Support, locale Global vs US, Client Care) diputus mengikuti Fase 0 untuk build dan dicatat lengkap di spesifikasi §12 — keputusan ini bisa berubah bila observasi ulang live membuktikan sebaliknya.
