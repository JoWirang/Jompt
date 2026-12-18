# LAPORAN PERBEDAAN — Replika vs Situs Asli: Halftone Studio House
# URL: https://halftonestudiohouse.example
# JENIS SITUS: Company profile / landing page (studio desain independen, single-page app)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (9 gerakan terdokumentasi, 1 belum teramati).
# Revisi 23 Nov 2026: §8A dibangun ulang dari observasi live 23 Nov (12 gerakan terverifikasi, 5 belum teramati, 2 klaim lama tidak terverifikasi — scroll memajukan sequence dan galeri 3D teramati live); musik "Nightfall by Rowan Tabor" sudah main saat masuk (browser hanya mengklik Pause, bukan memulai musik) — jangan membangun autoplay musik dengan suara.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/02-halftone-studio-house/halftone-studio-house/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-halftone-studio-house-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/cssda-research-2026-11-22.md bagian 2 dan
# ~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md bagian 02), termasuk
# parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 17 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("GETTING THINGS READY", "Halftone Studio House*studio", "JOY THROUGH DESIGN SINCE 2008",
  "Enter studio — COOKIES ON / SOUND ON", "Enter without cookies", "Pause motion",
  "ctrl K", "Brands that get that text.", "WE DESIGN for THAT MOMENT.",
  "Intro", "Moments", "Our work", "The difference", "The studio",
  "Let's talk (window)").
- Yang paling merusak kemiripan: situs asli adalah pengalaman WebGL/3D interaktif
  berwaktu (model floppy-disk 3D, opening sequence berwaktu, galeri foto 3D) yang
  TIDAK bisa direplikasi 1:1 dari catatan tertulis — replika meniru struktur dan
  teks dari catatan, dengan galeri 3D diganti representasi statis. Selain itu,
  banyak isi tidak tercatat di observasi (teks kiri-atas entry gate, isi section
  The studio / Moments / The difference / Let's talk, footer, alamat email),
  sehingga bagian-bagian itu dibiarkan kosong di replika, bukan dikarang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Our work — galeri 3D | Ruang 3D hitam (WebGL) dengan foto-foto proyek tersebar di berbagai sudut/kedalaman, baris "WE DESIGN for THAT MOMENT.", kontrol sound on/off | Representasi statis: 6 panel gradien warna di ruang hitam dengan sudut/kedalaman berbeda (bukan WebGL), baris dan kontrol suara ada | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa observasi live galeri 3D dan aset aslinya — WebGL/3D penuh tidak bisa dibangun dari catatan tertulis. Perbaikan terbaik: observasi live galeri 3D (nama/jumlah/isi foto, cara navigasi), lalu bangun ulang dengan WebGL atau tiruan interaktif yang mendekati | Critical |
| 2 | Homepage | Preloader, opening, galeri | Model 3D floppy-disk interaktif | Tidak ada model floppy-disk di replika | Model 3D tidak bisa direplikasi 1:1 dari catatan tertulis — bentuk, posisi, dan perilaku interaksinya tidak tercatat. Observasi ulang situs asli dan catat modelnya (bentuk, posisi, apa yang terjadi saat diklik/digerakkan), lalu bangun sebagai model 3D | High |
| 3 | Homepage | Entry gate | Teks sans kecil kiri-atas (isi tidak tercatat) | Area kiri-atas dibiarkan kosong (dengan komentar HTML) | Observasi ulang entry gate dan salin teks kiri-atas verbatim, lalu isi | High |
| 4 | Homepage | Foto | Foto pesta yang diredupkan (preloader/entry gate), foto full-bleed yang diredupkan (opening), foto-foto proyek (galeri 3D) | Semua foto diganti stand-in gradien/siluet (bokeh hangat, panel warna) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 5 | Homepage | The studio | Section "The studio" (isi tidak tercatat di observasi) | Section hanya berisi heading "The studio", tanpa isi | Observasi ulang section The studio (teks, foto, komponen) dan bangun isinya verbatim | High |
| 6 | Homepage | Moments, The difference, Let's talk | Section yang tercantum di jendela pencarian Cmd+K (isi tidak tercatat) | Tidak ada section untuk ketiganya; item tetap tercantum di jendela pencarian, klik menutup jendela tanpa navigasi | Observasi ulang ketiga section itu (isi dan cara mencapainya) dan bangun; sampai saat itu jangan dikarang | High |
| 7 | Homepage | Opening sequence | Sequence berwaktu (timed); scroll tidak memajukannya dalam sesi observasi; cara memajukannya tidak terverifikasi | Opening tampil sebagai tahap statis setelah masuk; scroll ke bawah mencapai Our work | Verifikasi cara sequence berwaktu itu maju di situs asli (otomatis setelah waktu tertentu? klik? tombol?) dan samakan perilakunya | Medium |
| 8 | Homepage | Preloader | Preloader panjang "GETTING THINGS READY"; durasi, ritme, dan ada/tidaknya angka persen tidak tercatat | Preloader tampil 2,6 detik lalu masuk entry gate (durasi ini pilihan replika, bukan hasil observasi) | Amati durasi dan perilaku preloader di situs asli (berapa detik, apakah ada persen/progress) dan samakan | Medium |
| 9 | Homepage | Header/top bar — mail pill | Pill mail hitam (alamat email di baliknya tidak tercatat) | Pill mail hitam dengan ikon amplop; klik tidak ke mana-mana (tidak ada alamat yang dikarang) | Observasi ulang: alamat email di balik pill mail, lalu pasang mailto: yang benar | Medium |
| 10 | Homepage | Jendela pencarian Cmd+K | Jendela pencarian dengan 6 item; tampilan (warna, ukuran, posisi, cara menutup) tidak tercatat detailnya | Jendela gelap sederhana di tengah-atas dengan kolom input dan 6 item; memilih item tidak mengubah URL (sesuai observasi) | Observasi ulang tampilan jendela pencarian dan samakan (posisi, warna, placeholder, perilaku filter saat mengetik) | Medium |
| 11 | Homepage | Footer | Footer tidak tercatat (apakah ada, isinya apa) | Tidak ada footer di replika | Observasi ulang: apakah situs asli punya footer dan isinya; bila ada, bangun; bila tidak ada, tetap tidak ada | Medium |
| 12 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: judul mengecil, panel galeri diperkecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Preloader: teks "GETTING THINGS READY", frame hitam membulat di atas foto yang diredupkan, titik kursor putih melingkar mengikuti mouse.
- Entry gate: "Halftone Studio House*studio" putih besar huruf kecil (asterisk sebagai titik), "JOY THROUGH DESIGN SINCE 2008" kanan-atas, tombol pill putih "Enter studio — COOKIES ON / SOUND ON" dengan ikon suara, tooltip "Enter without cookies" (muncul saat hover, klik masuk tanpa cookies), "Pause motion" kanan-bawah.
- Opening sequence: foto full-bleed yang diredupkan, top bar kecil (logo "g" smiley kuning kotak membulat kiri; pill hitam "ctrl K" dan pill mail hitam kanan), baris besar putih italic/grotesque "Brands that get that text.", pill kontrol audio abu-abu kanan-bawah.
- Arsitektur: satu halaman / single-page app; memilih item di pencarian tidak mengubah URL.
- Jendela pencarian Cmd+K: mencantumkan keenam item berurutan — Intro, Moments, Our work, The difference, The studio, Let's talk (window).
- Our work: baris "WE DESIGN for THAT MOMENT." dan kontrol sound on/off.
- Yang TIDAK ADA tetap tidak ada: tidak ada menu navigasi konvensional, tidak ada form, tidak ada newsletter, tidak ada login, tidak ada keranjang/checkout, tidak ada pengalih bahasa, tidak ada toggle gelap/terang, tidak ada teks/footer/alamat yang dikarang.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12 (galeri 3D live, model floppy-disk, teks kiri-atas entry gate, isi The studio/Moments/The difference/Let's talk, cara maju opening sequence, durasi preloader, alamat email, tampilan jendela pencarian, footer, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga/stok/feed live yang tercatat di situs ini.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien/siluet dan mencatatnya sebagai perbedaan (item 4).
- Model 3D floppy-disk interaktif dan loader "GETTING THINGS READY" TIDAK bisa direplikasi 1:1 dari catatan tertulis — replika meniru struktur dan teks dari catatan; bagian yang tidak bisa direplikasi dicatat di sini (item 1, 2, 8).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Galeri 3D hanya terlihat di capture CSSDA, bukan live dalam sesi observasi — scroll tidak memajukan opening sequence berwaktu di sesi ini.
