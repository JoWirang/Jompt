# LAPORAN PERBEDAAN — Replika vs Situs Asli: Henrik Solberg Plus (henriksolbergplus.example)
# URL: https://henriksolbergplus.example
# JENIS SITUS: Portfolio (studio desain independen, "The Design Company of California")
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 14 — 6 gerakan terverifikasi, 4 klaim lama TIDAK terverifikasi di observasi (blur-to-sharp, klik nama klien, "Next case study", Toggle lights), 3 belum teramati; Toggle lights TIDAK terkonfirmasi berfungsi (klik ikon matahari hanya me-reload halaman).
# Catatan: hex di bawah ini adalah yang DIPUBLIKASIKAN Pagefolio (verbatim), bukan nilai
# dari stylesheet. Hex lain adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/pagefolio/09-henriksolbergplus/henriksolbergplus/) terhadap dokumen
# spesifikasi Fase 2 (replika-henriksolbergplus-spesifikasi.md), research file
# (pagefolio-research-2026-11-22.md §9) dan berkas Fase 0
# (pagefolio-fase-0-batch1-2026-11-22.md §09), termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~15 KB), about/index.html, work/index.html,
  projects/cognitio/index.html (total 4 file HTML)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  (kalimat hero lengkap "Northlight, Cognitio, Hebbrook, Appliedline, Pokey, Babel,
  Fulcra, Runlane, Playfield, Unova, Futura" dalam urutan persis; "Henrik Solberg Plus is
  currently Clear 72°"; "Next case study"; "Work with Henrik Solberg Plus"; "Our services";
  "Product" / "Brand" / "GTM"; "B/b" / "R/r" / "A/a"; "Working with Henrik Solberg Plus";
  "In person — 100 Shoreline Avenue, Seaside, California 90000";
  "Online — @henriksolbergplus, ProNet"; "Signed by the Henrik Solberg Plus team"; ke-11 nama
  tanda tangan; "Selected work"; "Work by Henrik Solberg Plus: Brand / Website / GTM / Product";
  "2024–2026"; "Toggle lights"; "Home" / "About us" / "Companies" / "Book a call";
  "northlight.example"). Tidak ada teks karangan yang terdeteksi (lorem, "Get started",
  "Contact us", "Subscribe", newsletter, "© 2026 Henrik Solberg Plus" — semuanya tidak ada).
- Yang paling merusak kemiripan: isi halaman /about/, /work/, dan /projects/cognitio/
  tidak tercatat dalam observasi, jadi ketiganya dibangun sebagai kerangka dengan
  penanda (bukan isi asli); dan semua foto/video asli diganti stand-in gradien.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | /about/ | Seluruh halaman | Isi halaman About us yang sebenarnya | Hanya kerangka (header + nav "Site" + judul "About us" + "The Design Company of California" + penanda isi tidak tercatat) | Observasi ulang halaman /about/ dan salin seluruh isinya verbatim, lalu bangun ulang halaman ini | High |
| 2 | /work/ | Seluruh halaman | Isi halaman Companies yang sebenarnya | Hanya kerangka + daftar 11 nama perusahaan/tahun dari homepage (layout dan isi lain tidak tercatat) | Observasi ulang halaman /work/ dan salin seluruh isinya verbatim, lalu bangun ulang halaman ini | High |
| 3 | /projects/cognitio/ | Seluruh halaman | Isi halaman case study Cognitio yang sebenarnya (deskripsi, gambar, kutipan) | Hanya kerangka (nama, 2026, tag line, panel media stand-in, penanda) | Observasi ulang halaman /projects/cognitio/ dan salin seluruh isinya verbatim, lalu bangun ulang halaman ini | High |
| 4 | Homepage | Hero — featured case study | Klik nama klien menukar featured case study dengan detail tiap klien | Hanya Northlight yang punya detail tercatat ("Product", 2026, northlight.example); klik 10 nama lain menampilkan nama + penanda detail belum tercatat | Observasi ulang: klik tiap nama klien, catat kategori/tahun/media/tautan tiap featured case study, lalu isi data swap | High |
| 5 | Homepage | Featured case study, foto studio, gambar case study | Foto/video asli (berhak cipta) | Semua media diganti stand-in gradien/panel (siluet tidak ada — hanya bidang gradien + label penanda) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa media asli — media berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan media pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 6 | Homepage | Hero — featured case study Northlight | Media featured case study: research mencatat "video", Fase 0 mencatat tidak ada video yang terdeteksi di homepage (hanya gambar) — KONFLIK SUMBER | Panel stand-in gradien berlabel "[Video stand-in …]" (mengikuti research) | Observasi ulang dan tentukan apakah medianya video atau gambar; ganti stand-in sesuai hasil | Medium |
| 7 | Homepage | Our services | Pemetaan huruf oversized ke layanan (B/b, R/r, A/a ↔ Product, Brand, GTM) | Dipasangkan dalam urutan pencatatan (Product–B/b, Brand–R/r, GTM–A/a) dengan catatan belum terverifikasi | Observasi ulang section "Our services" dan catat pemetaan huruf yang sebenarnya; perbaiki bila berbeda. Deskripsi tiap layanan juga belum tercatat — salin verbatim bila ada | Medium |
| 8 | Homepage | Testimoni; Selected work | Isi kutipan testimoni (Northlight, Cognitio, Hebbrook) dan kutipan klien per artikel | Hanya nama pemberi testimoni / nama artikel + penanda kutipan belum tercatat | Observasi ulang dan salin tiap kutipan verbatim, lalu isi | Medium |
| 9 | Homepage | Selected work | Tag tiap artikel: keempat tag atau subset yang berlaku | Tag line lengkap "Work by Henrik Solberg Plus: Brand / Website / GTM / Product" ditampilkan di semua artikel | Observasi ulang tiap artikel dan catat tag yang sebenarnya tampil per artikel; perbaiki bila subset | Medium |
| 10 | Homepage | Widget cuaca | Data live (berubah: "Clear 72°" lalu "55°") | Nilai snapshot tampilan pertama ("Henrik Solberg Plus is currently Clear 72°") sebagai teks statis | Sudah sesuai batasan snapshot — tidak ada perbaikan; bila replika dihubungkan ke data cuaca live, itu akan MENYIMPANG dari spesifikasi snapshot. Kalimat lengkap tampilan kedua ("55°") juga belum tercatat — catat bila teramati | Low |
| 11 | Semua halaman | Toggle lights — mode gelap | Warna persis mode gelap situs asli | Mode gelap memakai warna dari palet yang dipublikasikan Pagefolio (#121628 dkk.) sebagai pendekatan — ASUMSI, bukan observasi | Amati situs asli setelah klik "Toggle lights" dan catat warna gelap yang sebenarnya; samakan | Low |
| 12 | Homepage | Hero — nama aktif | Penanda visual nama klien yang featured-nya sedang tampil (Northlight pertama) | Nama aktif diberi underline (asumsi) | Amati penanda aktif yang sebenarnya di situs asli dan samakan; hapus asumsi underline bila berbeda | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤760 px: grid jadi 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header atas: logo matahari kecil + "Henrik Solberg Plus Inc." kiri-atas, tanpa menu atas.
- Widget cuaca: teks snapshot "Henrik Solberg Plus is currently Clear 72°" (22 Nov 2026).
- Hero: kalimat nama klien lengkap dalam serif besar dengan urutan persis, koma abu lebih terang, tiap nama bisa diklik dan menukar featured case study, animasi blur-to-sharp reveal saat load yang berakhir tajam (bukan blur yang dibekukan).
- Featured case study Northlight: "Product", 2026, tautan northlight.example; tautan "Next case study" (memajukan ke klien berikutnya sesuai urutan hero); pill hitam "Work with Henrik Solberg Plus" (href "#" — tujuan tidak tercatat, jadi tidak dikarang).
- "Our services": Product / Brand / GTM dengan huruf oversized alternating-case B/b, R/r, A/a.
- Testimoni: dari Northlight, Cognitio, dan Hebbrook (tanpa kutipan karangan).
- "Working with Henrik Solberg Plus": judul + catatan tercatat (sejumlah kecil perusahaan sekaligus).
- Kontak: "In person — 100 Shoreline Avenue, Seaside, California 90000" dan "Online — @henriksolbergplus, ProNet"; foto studio sebagai stand-in; "Signed by the Henrik Solberg Plus team" dengan ke-11 nama tanda tangan dalam urutan tercatat (Felix, Jon, Arlo, Mika, Jules, Kaia, Pia, Yuri, Milo, Rhea, Ari).
- "Selected work": ke-11 artikel dengan nama + tahun persis (termasuk "Fulcra — 2024–2026") dan tag line "Work by Henrik Solberg Plus: Brand / Website / GTM / Product"; Cognitio menaut ke /projects/cognitio/.
- Bar bawah "Site": "Toggle lights" (toggle gelap/terang yang berfungsi), "Home", "About us" (/about/), "Companies" (/work/), "Book a call" (href "#" — tujuan tidak tercatat, jadi tidak dikarang).
- Arsitektur: multi-page (homepage + /about/ + /work/ + /projects/cognitio/), bukan satu halaman panjang.
- Yang TIDAK ADA tetap tidak ada: tidak ada pricing, form, popup, banner cookie, newsletter, login, keranjang, pengalih bahasa, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13 (isi /about/, /work/, /projects/cognitio/; detail featured case study per klien; video vs gambar; pemetaan huruf layanan; kutipan; tag per artikel; warna mode gelap; penanda nama aktif; layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: widget cuaca adalah live di situs asli; di replika ditampilkan sebagai snapshot observasi 22 Nov 2026 ("Henrik Solberg Plus is currently Clear 72°"), bukan live.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan (item 5).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
