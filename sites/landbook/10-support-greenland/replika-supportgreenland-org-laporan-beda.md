# LAPORAN PERBEDAAN — Replika vs Situs Asli: Meridian Studio 17
# URL: https://meridianstudio17.example
# JENIS SITUS: Lain-lain — situs kampanye advokasi/komunitas, dengan blog/media dan toko merch
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB) | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 15 — video hero ternyata autoplay kontinu (bukan still), parallax/fade-in TIDAK terverifikasi, hover headline dan klik VIDEO: VISIT Meridian Studio 17 tanpa perubahan terlihat; build-fix diperlukan: video hero di replika masih still (gradien), bukan video autoplay.
# Catatan: hex yang dipublikasikan the gallery adalah VERBATIM dari halaman detail the gallery;
# semua hex lain adalah PERKIRAAN VISUAL.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/10-support-greenland/meridian-studio-17/)
# terhadap dokumen spesifikasi Fase 2 (replika-meridian-studio-17-spesifikasi.md)
# dan berkas observasi (landbook-research-2026-11-22.md §10 dan
# landbook-fase-0-batch1-2026-11-22.md §10), termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 12 KB), news.html, events.html, take-action.html
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Meridian Studio 17's future belongs to Kalvikers",
  "Join 800,000+ people demanding respect for Meridian Studio 17's right to self-determination.",
  "VIDEO: VISIT Meridian Studio 17", "Latest Updates",
  "The agreement between Meridian Studio 17, Nordmark and Westland has been signed in Harbor City.",
  "Sep 23, 2026", "Stand with Meridian Studio 17. Get involved today.",
  "Get notified about events and news…", "JOIN THE MOVEMENT",
  "SITE AND BRAND IDENTITY BY NORTHFOLD/STUDIO", "NEWS", "EVENTS", "MERCH",
  "TAKE ACTION", "EN | KA", "About", "Contact", "Organisations",
  "Community Events", "Privacy Policy", "Instagram", "Facebook", "YouTube").
  "SUPPORT" ter-render lewat CSS text-transform:uppercase dari teks sumber "Support"
  di hero-wordmark — tampil sebagai "Meridian Studio 17" seperti aslinya.
- Yang paling merusak kemiripan: hanya 1 dari 5 item "Latest Updates" yang tercatat
  verbatim (4 item lain tidak bisa diisi tanpa mengarang), isi halaman
  Events/Take Action tidak tercatat, halaman Merch dan halaman footer tidak dibangun,
  dan video still diganti stand-in gradien.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Latest Updates | Lima item berita bertanggal, Agu–Okt 2026, lengkap dengan judul + tanggal | Hanya 1 item terisi verbatim ("The agreement between Meridian Studio 17, Nordmark and Westland has been signed in Harbor City." — Sep 23, 2026); 4 item lain ditandai "[News item not captured verbatim…]" | Observasi ulang halaman homepage/News dan salin judul + tanggal keempat item verbatim, lalu isi daftar. Jangan mengarang | High |
| 2 | Homepage | Video still full-bleed | Video still asli: nelayan di atas es laut saat matahari terbenam, ber-caption "VIDEO: VISIT Meridian Studio 17" | Stand-in gradien matahari terbenam + siluet nelayan SVG + caption yang sama | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Merchandise | /merchandise/ | Halaman Merch ada di nav; isi (produk, harga, gambar) tidak tercatat | Halaman TIDAK dibangun; tautan MERCH di nav memakai href "#" (tautan mati) | Observasi ulang /merchandise/ dan catat katalognya (produk, harga, gambar), lalu bangun halamannya | High |
| 4 | Events | /events/ | Halaman Events ada di nav; isi acara tidak tercatat | Halaman minimal: judul "Events" + penanda "[Event items not captured verbatim…]" | Observasi ulang /events/ dan catat daftar acara (judul, tanggal, lokasi), lalu isi halaman | High |
| 5 | Take Action | /take-action/ | Halaman Take Action ada di nav; isi tidak tercatat | Halaman minimal: judul "Take Action" + penanda "[Take Action page content not captured verbatim…]" | Observasi ulang /take-action/ dan catat isi + tautan aksinya verbatim, lalu isi halaman | High |
| 6 | Footer | About / Contact / Organisations / Community Events / Privacy Policy | Lima halaman footer ada; isinya tidak tercatat | Halaman-halaman TIDAK dibangun; tautan footer memakai href "#" (tautan mati) | Observasi ulang tiap halaman footer dan bangun halamannya; verifikasi href persis tiap tautan | Medium |
| 7 | Semua halaman | Footer — tautan sosial | Instagram, Facebook, YouTube | Tautan memakai href "#" (href tidak terverifikasi di Fase 0) | Verifikasi href persis tiap tautan sosial dari situs asli, lalu pasang | Medium |
| 8 | Homepage | Newsletter | Field name / email / dropdown negara + tombol "JOIN THE MOVEMENT" | Field dan tombol dibangun; dropdown negara hanya berisi satu opsi placeholder ("Country of residence") karena daftar negaranya tidak tercatat; perilaku submit tidak dibangun (form dicegah submit) | Observasi ulang: catat placeholder/label persis, daftar opsi dropdown, dan perilaku submit (pesan sukses/error), lalu samakan | Medium |
| 9 | Semua halaman | Header | Nav monospace NEWS / EVENTS / MERCH / TAKE ACTION + "EN | KA"; logo header tidak tercatat | Nav + switch bahasa dibangun; TIDAK ada logo (sesuai spesifikasi — jangan dikarang) | Observasi ulang header: apakah ada logo/wordmark kecil; bila ada, tambahkan sesuai aslinya | Medium |
| 10 | Semua halaman | Switch bahasa EN \| KA | Toggle EN / KA ada di header; perilaku saat diklik tidak tercatat | Switch tampil sebagai teks "EN | KA" (bukan tautan aktif) | Observasi ulang: klik KA dan catat apakah konten berubah ke Kalvish; bila ya, bangun perilaku yang sama | Medium |
| 11 | Homepage | Video still | Item video "VIDEO: VISIT Meridian Studio 17" — bisa diputar atau hanya still tidak tercatat | Dibangun sebagai still (gambar gradien) tanpa kontrol play | Verifikasi apakah ada tombol play/pemutar video di situs asli; bila ada, bangun kontrol yang sama | Medium |
| 12 | Semua halaman | Responsif, warna, tipografi | Layout tablet/mobile, radius sudut, lebar container, pemakaian persis warna palet the gallery di halaman, nama font — tidak tercatat | Replika memakai fallback responsif dasar (media query ≤720 px) dan font sistem (condensed sans/neutral sans + monospace sistem) — ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, identifikasi font bila terpublikasi, dan petakan pemakaian warna palet; samakan dan hapus asumsi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero: wordmark "Meridian Studio 17" raksasa (condensed sans hitam, mengisi viewport) + setengah lingkaran merah di kanan-atas; hero PERSISTEN, bukan loader — TIDAK ADA layar loading yang dibangun.
- Header: putih, sticky, nav monospace NEWS / EVENTS / MERCH / TAKE ACTION, switch "EN | KA".
- Tab "TAKE ACTION" merah vertikal, fixed di tepi kanan viewport, tetap terlihat saat scroll.
- Headline: "Meridian Studio 17's future belongs to Kalvikers" + "Join 800,000+ people demanding respect for Meridian Studio 17's right to self-determination."
- Video still: full-bleed, caption "VIDEO: VISIT Meridian Studio 17", bergulir di bawah header sticky.
- Latest Updates: judul section + satu item verbatim lengkap ("The agreement between Meridian Studio 17, Nordmark and Westland has been signed in Harbor City." — Sep 23, 2026).
- CTA: "Stand with Meridian Studio 17. Get involved today." + tombol "TAKE ACTION" menuju halaman Take Action.
- Newsletter: teks "Get notified about events and news…" + field name / email / dropdown negara + tombol "JOIN THE MOVEMENT".
- Footer: "SITE AND BRAND IDENTITY BY NORTHFOLD/STUDIO" + About / Contact / Organisations / Community Events / Privacy Policy + Instagram, Facebook, YouTube.
- Palet the gallery dipakai verbatim sebagai daftar (#82A5C5, #A0999A, #343437, #7C7676, #575354, #6699C6, #A0B9D3, #667B9A, #27354A, #47566F); merah matahari bendera ditandai perkiraan visual.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, pricing, toggle gelap/terang, audio, peta, 3D, popup, banner cookie, login, keranjang, checkout, filter/sort/pencarian, pagination, atau "load more".

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 10, 11 (isi berita 4 item, Merch, Events, Take Action, halaman footer, href sosial, detail newsletter, logo header, perilaku EN | KA, sifat video).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: feed berita/acara adalah snapshot saat observasi (Agu–Okt 2026), bukan live.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in gradien + siluet dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
