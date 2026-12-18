# LAPORAN PERBEDAAN — Replika vs Situs Asli: Kopi Senja One
# URL: https://kopisenjaone.example
# JENIS SITUS: TIDAK DAPAT DITENTUKAN (situs tidak dimuat selama Fase 0 — lihat item 1)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov: §8A dibangun ulang dari observasi live Fase 2 batch 21 — 5 gerakan Terverifikasi, 1 TIDAK terverifikasi (kolase tetap/scroll), 4 BELUM TERAMATI; loader hitam dan parallax scroll terkonfirmasi, objek 3D berguling kontinu adalah signature.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/20-seksy-planety/seksyplanety-com/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-seksyplanety-com-spesifikasi.md) dan
# berkas observasi (design-prompts/godly-research-2-2026-11-22.md §9 dan
# replika-website/godly-fase-0-batch2-2026-11-22.md §20), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — dan TIDAK
# BISA dilakukan: situs live TIDAK terverifikasi sama sekali selama Fase 0 (tidak
# dimuat; hanya layar hitam "LOADING…" setelah menunggu, reload, dan pengecekan ulang
# beberapa menit kemudian). Replika ini dibangun HANYA dari catatan tertulis, dan
# perlu pengecekan ulang live sebelum boleh disebut terverifikasi (item 1 dan 9).

## Ringkasan
- File replika: index.html (satu halaman kolase tunggal, 13 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Kopi Senja One", "Kopi Senja One", "LOADING...", "POOL TONIGHT?", "BOOZY FRIDAYS",
  "TONKATSU, NO PORK", "THIS IS BANANAS!", "NEVER TOO SPICY", "INSTAGRAM",
  "TWITTER", "TURN ON THE MUSIC!"); "@kopisenjaone" muncul 3 kali, "FOLLOW ME"
  muncul 4 kali, "SHARE SHARE" muncul 3 kali — sesuai catatan.
- Yang paling merusak kemiripan: situs live tidak pernah terlihat di pass ini, jadi
  TIDAK ADA satu pun aspek visual yang terverifikasi terhadap situs asli — posisi
  kartu/stiker, warna persis, dan sifat loader semuanya bersandar pada catatan
  tertulis saja. Ilustrasi makanan asli diganti stand-in bentuk CSS/SVG.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Seluruh situs | Semua | Situs live TIDAK dimuat selama Fase 0: hanya layar hitam "LOADING…" di tengah, masih begitu setelah menunggu 10 detik, setelah reload, dan saat dicek ulang beberapa menit kemudian. Tidak ada menu, konten, jenis, peta situs, atau sifat konten yang bisa diamati | Replika dibangun HANYA dari catatan tertulis observasi Fase 1 (berkas research §9) — tidak ada satu pun elemen yang terverifikasi live di pass ini | Pengecekan ulang live di sesi/browser lain: muat https://kopisenjaone.example amati apakah kolase tampil, lalu bandingkan replika vs situs asli berdampingan, section demi section. Sampai itu dilakukan, replika ini TIDAK BOLEH disebut terverifikasi | Critical |
| 2 | Homepage | Loader | Menurut Fase 1: layar PUTIH, "Kopi Senja One" outline raksasa, "LOADING..." di kiri bawah. Menurut Fase 0: layar HITAM dengan "LOADING…" di tengah. Kedua catatan bertentangan | Replika memakai versi Fase 1 (putih, "Kopi Senja One" outline, "LOADING..." kiri bawah); elemen loader tetap ada di struktur halaman (tersembunyi) setelah loading, sesuai catatan Fase 1 | Cek ulang live: warna latar loader yang sebenarnya, posisi "LOADING...", dan apakah "LOADING…" Fase 0 adalah loader yang sama atau keadaan gagal muat; samakan replika dengan hasil cek ulang | Critical |
| 3 | Homepage | Kolase — ilustrasi | Ilustrasi makanan asli warna penuh (sushi salmon, botol hijau, pisang kuning, cabai merah, buah persik, mangkuk ramen, bola 8) | Semua ilustrasi diganti stand-in bentuk CSS sederhana (lingkaran, persegi, bentuk SVG-like) dalam warna yang tercatat | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa ilustrasi asli — ilustrasi berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan ilustrasi pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 4 | Homepage | Kolase — posisi kartu & stiker | Tujuh kartu bertumpukan dan stiker tersebar di atasnya, mengisi viewport; posisi persis tiap elemen TIDAK tercatat di berkas research | Posisi kartu/stiker di replika adalah penempatan yang wajar dari deskripsi (sudut/rotasi dipilih agar kolase bertumpukan dan mengisi viewport) — BUKAN posisi terverifikasi | Amati situs live dan catat posisi tiap kartu dan stiker (koordinat relatif / urutan tumpukan), lalu samakan; jangan klaim posisi saat ini terverifikasi | High |
| 5 | Homepage | Kolase — kartu sushi & peaches | Kartu sushi (hijau limau, sushi salmon) dan kartu peaches (ungu) tercatat TANPA label teks | Kedua kartu di replika dibuat tanpa bar label — sesuai catatan (tidak ada label yang dikarang) | Cek ulang live: apakah kedua kartu itu memang tanpa label, atau labelnya tidak terekam; bila ada label, tambahkan verbatim | Medium |
| 6 | Homepage | Kolase — "TURN ON THE MUSIC!" | Label tercatat; TIDAK diklik, sehingga tidak ada audio yang terverifikasi | Label di replika non-fungsional (tidak ada handler, tidak ada audio) — sesuai catatan | Cek ulang live: klik label dan catat apa yang terjadi (musik? pemutar? tidak ada apa-apa?); samakan perilaku replika dengan hasil cek ulang | Medium |
| 7 | Homepage | Kolase — sosial & klik kartu | Label "INSTAGRAM", "TWITTER", "@kopisenjaone" tercatat; perilaku klik label sosial dan kartu TIDAK diuji | Label sosial dan kartu di replika tidak punya tautan/handler (teks biasa) — sesuai catatan (tidak ada URL yang tercatat, jangan dikarang) | Cek ulang live: klik tiap label sosial dan kartu, catat URL/tujuan; tambahkan tautan hanya bila terverifikasi | Medium |
| 8 | Homepage | Kolase — parallax | Posisi kartu bergeser SEDIKIT antar tampilan, konsisten dengan parallax mouse/scroll; arah, jarak, dan pemicu persis TIDAK tercatat | Replika memakai pergeseran kecil mengikuti gerakan mouse (translate berlawanan arah, 8–18 px sesuai data-depth tiap kartu) | Amati parallax asli (mouse? scroll? keduanya? seberapa jauh?) dan samakan besaran/pemicunya | Medium |
| 9 | Homepage | Arsitektur & peta situs | TIDAK DAPAT DITENTUKAN dari Fase 0; Fase 1 hanya mencatat satu kolase tetap tanpa header/nav/footer dan scrolling tidak berpindah ke section lain | Replika hanya satu halaman (index.html) tanpa header/nav/footer dan tanpa section tambahan | Cek ulang live: pastikan tidak ada halaman lain (About/kontak/galeri) atau section di bawah kolase; bila ada, bangun halamannya dan perbarui spesifikasi | High |
| 10 | Homepage | Responsif | Ukuran viewport observasi Fase 1 TIDAK tercatat; layout tablet/mobile BELUM TERVERIFIKASI | Replika memakai kolase yang mengisi viewport di semua ukuran (media query kecil untuk border/stroke) — pendekatan build, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Homepage | Tipografi | Display sans-serif polos outline raksasa; label kartu bold condensed kecil; TIDAK ADA nama font yang dipublikasikan | Font sistem (Arial/Helvetica + Arial Narrow) sebagai pendekatan; outline via -webkit-text-stroke | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Homepage | Warna | Hex adalah perkiraan visual dari deskripsi yang terlihat; Godly tidak memublikasikan hex | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 13 | Homepage | Loader — durasi | Durasi loader TIDAK tercatat di berkas research maupun Fase 0 | Replika menampilkan loader 1,2 detik lalu memudar | Amati durasi loader asli (apakah menunggu aset selesai?) dan samakan bila teramati | Low |
| 14 | Homepage | "LOADING..." di struktur halaman | Teks "LOADING..." tetap ada di struktur halaman setelah loading selesai (sifatnya — tersembunyi vs terlihat — tidak dirinci) | Elemen loader tetap ada di DOM (tersembunyi, opacity 0) setelah loading — teks "LOADING..." ada di struktur halaman | Cek ulang live: apakah teks itu terlihat atau tersembunyi setelah loading; samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan — terhadap catatan tertulis)
- Loader: "Kopi Senja One" outline raksasa di atas putih + "LOADING..." di kiri bawah (versi Fase 1); teks "LOADING..." tetap ada di struktur halaman setelah loading.
- Kolase tunggal yang mengisi viewport, tanpa header/nav/footer/section tambahan; scrolling tidak berpindah ke section lain (tidak ada konten di bawah kolase).
- Huruf latar raksasa outline hitam "Kopi Senja One" di belakang kartu.
- Ketujuh kartu dengan label dan warna yang tercatat: "POOL TONIGHT?" (hot pink, bola 8 hitam), "BOOZY FRIDAYS" (border ungu, botol hijau di atas abu-abu), kartu sushi (hijau limau, sushi salmon, tanpa label), kartu peaches (ungu, tanpa label), "TONKATSU, NO PORK" (abu-abu, mangkuk ramen, sumpit, telur, sebagian tersembunyi di belakang kartu lain — z-index kartu ramen paling rendah di replika), "THIS IS BANANAS!" (hot pink, pisang kuning), "NEVER TOO SPICY" (hijau limau, cabai merah).
- Stiker dengan teks dan pengulangan persis: "INSTAGRAM", "TWITTER", "@kopisenjaone" ×3, "TURN ON THE MUSIC!" (non-fungsional), "FOLLOW ME" ×4, "SHARE SHARE" ×3 baris.
- "TURN ON THE MUSIC!" tidak memutar audio apa pun (audio tidak pernah terverifikasi).
- Yang TIDAK ADA tetap tidak ada: tidak ada header, nav, footer, form, tombol CTA, popup, banner cookie, newsletter, login, keranjang, video player, atau pengalih bahasa.
- Tidak ada teks yang diparafrase, typo yang "diperbaiki", atau angka yang diubah — tidak ada angka/harga/tanggal yang tercatat untuk diubah.

## Sisa pekerjaan verifikasi
15. Pengecekan ulang LIVE di sesi/browser lain (item 1) — prasyarat untuk semua item lain: muat situs, konfirmasi kolase tampil, selesaikan konflik loader (item 2), lalu bandingkan replika vs situs asli berdampingan.
16. Observasi ulang untuk menutup item 4, 5, 6, 7, 8, 10 (posisi kartu/stiker, label kartu sushi/peaches, perilaku "TURN ON THE MUSIC!", tautan sosial/klik kartu, parallax, layout tablet/mobile).

## Batasan yang jujur
- Situs live tidak terverifikasi sama sekali di pass ini (Fase 0: tidak dimuat) — replika ini dibangun dari catatan tertulis saja dan TIDAK BOLEH disebut terverifikasi sampai pengecekan ulang live dilakukan.
- Ilustrasi makanan asli tidak disalin mentah — replika memakai stand-in bentuk CSS/SVG dan mencatatnya sebagai perbedaan (item 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Jenis situs dan peta situs tidak ditentukan dan tidak ditebak — bila cek ulang live menemukan halaman lain, spesifikasi dan replika harus diperbarui.
