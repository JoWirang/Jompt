# LAPORAN PERBEDAAN — Replika vs Situs Asli: NightRun 18
# URL: https://nightrun18.example
# JENIS SITUS: Company profile / landing page untuk aplikasi kamera instan — efektif SATU halaman
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi batch 31 — 11 gerakan Terverifikasi, 5 belum teramati (1 klaim lama TIDAK terverifikasi: model 3D ternyata selesai loading setelah rest 5 detik; toggle dark mode dan sekuens scroll phone 3D kini terverifikasi).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/17-NightRun 18/NightRun 18/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-NightRun 18-spesifikasi.md) dan berkas observasi
# (onepagelove-research-2-2026-11-22.md section "=== 7. NightRun 18 ===" + Fase 0),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini
# — itu sisa pekerjaan yang tercatat di bawah (item 12). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu halaman)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("The instant camera you'll never run out of.", "Every pack starts with just 8 shots.",
  "MADE FOR THE FLIPPHONE DUO", "Fold it shut. Shoot. Open it up.", "SHOOT LIKE REAL FILM",
  "Donwload NightRunn 18" [typo asli, tidak diperbaiki], "Loading the model…",
  "2026 NightRun 18 App, All rights reserved.", ketiga ulasan, "Rated 5 out of 5").
- Yang paling merusak kemiripan: situs ini paling buruk render-nya saat observasi — kolase
  hero (6 gambar), model 3D, dan sebagian besar foto kartu bento tidak pernah tampil,
  sehingga replika memakai placeholder/pengganti untuk semua visual tersebut.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Kolase telepon/instant-print (6 gambar) — masih "pending" setelah 6 detik dan tidak pernah muncul saat observasi | 6 bingkai instant-print kosong dengan blok gradien warna | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — foto berhak cipta tidak bisa disalin mentah, dan isi gambar tidak pernah terlihat. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | 3D section | Penampil model 3D (a WebGL library) — selama observasi tetap "Loading the model…", model tidak pernah tampil | Area penampil dengan teks "Loading the model…" (placeholder sesuai observasi) | Observasi ulang dengan browser yang bisa memuat model 3D; bila model tampil, catat bentuk/animasi lipatnya dan bangun penampil yang setara | High |
| 3 | Homepage | Features — kartu bento & film pack | Foto kartu bento dan artwork film pack (leopard-print, 80-an "coming soon", polka-dot) — sebagian besar pending/kosong di screenshot | Swatch pola CSS (leopard garis, gradien 80-an, polka-dot) sebagai pengganti artwork | Observasi ulang sampai foto/artwork tampil, lalu ganti swatch dengan pengganti paling mirip | Medium |
| 4 | Homepage | Reviews | Teks lengkap ulasan pertama ("Shared Albums!") | Ulasan pertama terpotong: "…I hav… [terpotong di data observasi]" | Observasi ulang ulasan pertama dan salin teks lengkapnya verbatim; ganti penanda terpotong dengan teks asli. Jangan melengkapi dengan karangan | Medium |
| 5 | Homepage | Header — toggle terang/gelap | Toggle "Toggle light and dark" (ikon bulan) — TIDAK diuji saat observasi, tampilan mode gelap tidak terverifikasi | Toggle dibangun dan mengubah latar ke gelap (tampilan mode gelap adalah ASUMSI) | Uji toggle di situs asli, catat warna/layout mode gelap, lalu samakan; hapus asumsi | Medium |
| 6 | Homepage | Footer — halaman legal | Tautan "Privacy Policy", "Terms of Service", "Cookies", "Contact" (URL tidak terverifikasi dari homepage) | Keempat tautan memakai href "#" (placeholder) dan halaman legal TIDAK dibangun | Verifikasi URL tiap halaman legal dari homepage, lalu bangun halaman-halamannya | Medium |
| 7 | Homepage | Header — nav | Href persis anchor nav (Film Packs, Create, About, Download) — hanya #features yang terverifikasi polanya | Anchor mengikuti pola dalam halaman (#features, #film-packs, #create, #about, #download) | Verifikasi href tiap item nav di situs asli dan samakan | Low |
| 8 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika memakai fallback responsif dasar (grid menumpuk, nav disembunyikan di layar sempit) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 9 | Homepage | Reviews | Gambar bintang/ulasan (pending/kosong di screenshot) | Bintang digambar sebagai karakter "★★★★★" + teks "Rated 5 out of 5" | Observasi ulang tampilan bintang asli dan samakan bila berbeda | Low |
| 10 | Homepage | Semua halaman | Tipografi: a heavy display serif (serif display), a system sans, a neo-grotesque sans — nama dari halaman detail the gallery, bukan dari stylesheet | Font sistem (a heavy display serif/Georgia serif + a neo-grotesque sans/a system sans sans) sebagai pendekatan | Bila nama font teridentifikasi dari stylesheet, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Homepage | Warna | Hex adalah perkiraan visual dari observasi | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header sticky: logo "C" melingkar, wordmark "NightRun 18" (tracking lebar) dengan bar multi-warna tipis di atasnya (ungu, hijau, kuning, merah), nav "Features" / "Film Packs" / "Create" / "About", tombol hitam "Download", tombol toggle terang/gelap (ikon bulan) di tepi kanan.
- Hero: headline "The instant camera you'll never run out of.", sub-teks verbatim, tombol "Download on the App Market" dan "Get it on Play Market".
- 3D section: label "MADE FOR THE FLIPPHONE DUO", judul "Fold it shut. Shoot. Open it up.", teks "Closed, the cover screen is an instant camera you can shoot with one hand.", dan placeholder "Loading the model…" sesuai keadaan teramati.
- Features: label ungu "SHOOT LIKE REAL FILM", judul "Every pack starts with just 8 shots.", paragraf verbatim, keenam item checklist verbatim berurutan, ketiga kartu ("Collect Film packs.", "Create your own film.", "One camera. Everyone shoots.") verbatim, kartu "PHOTO BOOTH", "COLLAGE", dan "LIMITED EDITION FILM" verbatim termasuk pack leopard-print, 80-an "coming soon", dan polka-dot.
- Reviews: ketiga ulasan dengan "Rated 5 out of 5", judul dan isi verbatim, nama "Reviewer A", "Reviewer B", "Reviewer C" — ulasan pertama ditulis apa adanya dengan penanda terpotong, tidak dilengkapi.
- Final CTA: judul "Your moments deserve to be instant." dan typo asli "Donwload NightRunn 18 and start creating your instant memories today." — TIDAK diperbaiki.
- Footer: wordmark "NightRun 18", "2026 NightRun 18 App, All rights reserved.", tautan "Privacy Policy", "Terms of Service", "Cookies", "Contact", "NightRun 18 on Photogram", "NightRun 18 on ClipTok".
- Interaksi: kartu fade/slide masuk saat scroll; garis bawah nav berpindah mengikuti posisi scroll; toggle terang/gelap mengubah tema.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, pagination, atau tombol "back to top".
- Yang TIDAK DIKARANG: teks ulasan pertama tidak dilengkapi; model 3D tidak dikarang — placeholder "Loading the model…" dipakai sesuai observasi.

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8 (model 3D, artwork film pack, ulasan pertama lengkap, mode gelap, URL halaman legal, href nav, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada elemen live yang tercatat di situs ini.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1, 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 8), bukan ditebak.
- Situs ini paling buruk render-nya saat observasi (kolase hero, model 3D, dan foto kartu tidak pernah tampil) — replika memakai placeholder sesuai keadaan teramati, bukan tebakan isi visual.
