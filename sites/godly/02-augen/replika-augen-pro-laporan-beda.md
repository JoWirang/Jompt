# LAPORAN PERBEDAAN — Replika vs Situs Asli: Metrik Collective (Metrik Collective Pro)
# URL: https://metrikcollective.example
# JENIS SITUS: Company profile / landing page untuk brand wearable/neural-tech ("Beyond Humanware")
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 19 (11 gerakan; 7 Terverifikasi, 2 TIDAK terverifikasi, 2 BELUM TERAMATI); konflik teks statement ("enhance everyday life." vs "improve people's life."), wheel scroll, dan hero foto-vs-render dicatat di §12 spesifikasi/prompt.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/02-metrikcollective/metrik-collective/) terhadap dokumen spesifikasi
# Fase 2 (replika-metrik-collective-spesifikasi.md) dan berkas observasi
# (godly-research-2026-11-22.md §2 + godly-fase-0-batch1-2026-11-22.md §02),
# termasuk parse HTML dan pengecekan string verbatim otomatis (teks hasil render).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# CATATAN PENTING: observasi untuk situs ini tipis — research dan Fase 0 hanya mencatat
# hero, satu statement section, awal section hitam, dan struktur footer. Isi halaman
# produk/program TIDAK tercatat sama sekali, sehingga sebagian besar perbedaan di bawah
# ini adalah kekosongan yang jujur, bukan kesalahan build.

## Ringkasan
- File replika: index.html (homepage, 11 KB), a1-sense.html, a1-neuro.html, programs.html
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis (teks hasil render): semua teks kunci terkonfirmasi ada
  di index.html ("Beyond Humanware.", kalimat lengkap "Metrik Collective Pro is the first to engineer
  AI-driven, general-purpose Computing designed to improve people's life.",
  "Research Insight", "Meet Our", "A¹ Sense", "B¹ Eye", "A¹ Neuro", "1.0 Pages",
  "2.0 Follow", "© 2026", "Italy", "Wearable", "Neural", "Programs", "Updates",
  "Search", "Explore:", "Linkline").
- Yang paling merusak kemiripan: (1) kepala 3D hero diganti siluet SVG (foto/render
  berhak cipta tidak bisa disalin mentah); (2) isi halaman A¹ Sense, A¹ Neuro, dan
  Programs TIDAK tercatat di observasi, sehingga ketiga halaman itu hanya kerangka
  dengan penanda jujur; (3) isi lengkap section hitam "Meet Our" tidak tercatat.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Kepala manusia 3D-rendered cokelat-hitam gelap yang sangat besar dalam profil, mata tertutup, memudar lembut ke putih di leher | Siluet SVG profil kepala (gradien cokelat-hitam, fade ke putih di leher via mask, garis mata tertutup + alis) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — render 3D berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan render pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | A¹ Sense | Seluruh halaman | Halaman produk A¹ Sense (isi tidak tercatat di observasi) | Hanya header + footer + judul "A¹ Sense" + penanda "[Content of this page was not captured…]" | Observasi ulang halaman https://metrikcollective.example catat semua section/teks/gambar verbatim, lalu bangun isinya | Critical |
| 3 | A¹ Neuro | Seluruh halaman | Halaman produk A¹ Neuro (isi tidak tercatat di observasi) | Hanya header + footer + judul "A¹ Neuro" + penanda "[Content of this page was not captured…]" | Observasi ulang halaman https://metrikcollective.example catat semua section/teks/gambar verbatim, lalu bangun isinya | Critical |
| 4 | Programs | Seluruh halaman | Halaman Programs (isi tidak tercatat di observasi) | Hanya header + footer + judul "Programs" + penanda "[Content of this page was not captured…]" | Observasi ulang halaman https://metrikcollective.example catat semua section/teks/gambar verbatim, lalu bangun isinya | Critical |
| 5 | Homepage | Section hitam "Meet Our" | Section hitam yang dimulai "Meet Our" products — isi lengkap setelah "Meet Our" tidak tercatat | Heading "Meet Our" + tiga tautan produk (A¹ Sense, B¹ Eye, A¹ Neuro) sebagai pill | Observasi ulang section ini sampai bawah (teks, kartu produk, gambar), lalu bangun isinya; hapus/ganti tautan pill bila aslinya bukan pill | High |
| 6 | Homepage | Header — dropdown | "Wearable" dan "Neural" berupa dropdown (isi tidak tercatat) | Dropdown Wearable berisi A¹ Sense + B¹ Eye; dropdown Neural berisi A¹ Neuro (disimpulkan dari tautan hero: produk di /products/ vs /neurals/) | Verifikasi isi dropdown live; ganti isi bila berbeda | Medium |
| 7 | Homepage | Statement — frasa biru | Frasa akhir kalimat berwarna biru muda; batas awal frasa tidak tercatat | Frasa "to improve people's life." yang diberi warna biru muda | Verifikasi live kata mana persisnya yang biru; sesuaikan batas span biru | Medium |
| 8 | Homepage | Hero — tautan B¹ Eye | Pill link "B¹ Eye" ke halaman produk (path persis tidak terverifikasi di homepage) | Tautan B¹ Eye memakai href="#" (tautan mati, seperti pilot ZRK untuk tautan tak terverifikasi) | Verifikasi path live halaman B¹ Eye, lalu tautkan ke halaman replika B¹ Eye (belum dibangun pada pass ini) | Medium |
| 9 | Homepage | Footer — tautan legal | Privacy Policy dan Terms menaut keluar ke Boxdrop Files (URL persis tidak tercatat) | Privacy Policy dan Terms memakai href="#" | Verifikasi URL Boxdrop Files live, lalu pasang href yang benar | Medium |
| 10 | Homepage | Footer — "1.0 Pages" / "2.0 Follow" | "1.0 Pages" (daftar isi tidak tercatat); "2.0 Follow" Linkline, Chirper (URL profil tidak tercatat) | "1.0 Pages" diisi tautan ke halaman yang terverifikasi (A¹ Sense, B¹ Eye, A¹ Neuro, Programs, Updates); Linkline/Chirper memakai href="#" | Verifikasi isi "1.0 Pages" dan URL Linkline/Chirper live, lalu samakan | Medium |
| 11 | Homepage | Scroll | Lenis-smoothed scroll; plain wheel scroll tidak menggerakkan halaman pada awalnya; scroll via kontrol "Scroll to next section" | Scroll standar browser (scroll-behavior: smooth); tombol scroll bundar scroll ke statement section | Verifikasi perilaku Lenis live (apakah wheel scroll akhirnya bekerja); bila perlu, bangun smooth-scroll yang setara | Low |
| 12 | Semua halaman | Responsif | Layout desktop/tablet/mobile belum terverifikasi (ukuran layar observasi tidak tercatat) | Replika punya fallback responsif dasar (media query ≤760px: kepala di-redup-kan, padding mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport desktop, tablet, dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi | Clean grotesque sans, small caps/labels, hero statement light-weight; tidak ada nama font yang dipublikasikan | Font sistem (Inter/system sans/sans) sebagai pendekatan, weight 300 untuk statement | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 14 | Homepage | Search | "Search" ada di menu; perilaku dan hasil pencarian tidak tercatat | Tombol "Search" tanpa aksi (tidak ada fungsi pencarian yang dikarang) | Verifikasi perilaku Search live (apakah membuka panel/halaman hasil); bangun sesuai observasi | Low |
| 15 | Homepage | Loader | Apakah ada loader — tidak tercatat di research maupun Fase 0 | Tidak ada loader di replika | Verifikasi live (reload 2x, amati frame pertama); bila ada loader, bangun sesuai observasi | Low |
| 16 | Homepage | Header — hover/aktif | Styling hover tautan dan state aktif menu tidak tercatat | Hover sederhana (latar pill menggelap); tidak ada state aktif | Amati hover dan state aktif tiap tautan dan samakan bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: floating pill light grey fully rounded di top-centre, logo asterisk di lingkaran grey terpisah, isi pill "Wearable" / "Neural" / "Programs" / "Updates" / "Search" berurutan, Wearable/Neural berupa dropdown.
- Hero: latar putih/off-white, kepala besar mengisi kanan hero, bottom-left wordmark kecil "Metrik Collective" di atas "Beyond Humanware.", label "Explore:" + pill links "A¹ Sense", "B¹ Eye", "A¹ Neuro", tombol scroll bundar kecil bottom-left.
- Statement: kalimat verbatim lengkap, frasa akhir biru muda, pill outline biru "Research Insight", animasi blur-to-sharp word reveal yang berakhir menjadi teks tajam yang bisa dibaca (bukan kata blur yang dibekukan).
- Section hitam: latar hitam, dimulai "Meet Our".
- Footer: section bernomor "1.0 Pages" / "2.0 Follow" (Linkline, Chirper), Privacy Policy, Terms, "© 2026", "Italy".
- Tautan terverifikasi: A¹ Sense → a1-sense.html (live: https://metrikcollective.example), A¹ Neuro → a1-neuro.html (live: https://metrikcollective.example), Programs → programs.html (live: https://metrikcollective.example), Updates → https://metrikcollective.example
- Yang TIDAK ADA tetap tidak ada: tidak ada harga live, stok, feed, video, audio, peta, 3D interaktif, embed, form, popup, banner cookie, newsletter, login/paywall, toggle gelap/terang, pengalih bahasa, pagination, atau tombol CTA lain di hero.

## Sisa pekerjaan verifikasi
17. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
18. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15 (isi halaman produk/program, isi section "Meet Our", isi dropdown, batas frasa biru, path B¹ Eye, URL Boxdrop Files, isi "1.0 Pages", URL Linkline/Chirper, layout responsif, perilaku Search, loader).
19. Halaman Updates (https://metrikcollective.example) dan B¹ Eye belum direplikasi pada pass ini — replikasi setelah observasi (item 8, 18).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada konten dinamis yang tercatat di homepage — semua konten yang tercatat adalah statis.
- Foto/render berhak cipta tidak disalin mentah — replika memakai stand-in SVG dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Isi halaman A¹ Sense, A¹ Neuro, dan Programs tidak tercatat di observasi — replika membangun kerangka jujur dengan penanda, bukan karangan (item 2, 3, 4).
