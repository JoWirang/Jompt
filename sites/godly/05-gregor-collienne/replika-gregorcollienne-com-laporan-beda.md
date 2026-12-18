# LAPORAN PERBEDAAN — Replika vs Situs Asli: Sora Takahashi House
# URL: https://soratakahashihouse.example
# JENIS SITUS: Portfolio (fotografer)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 19 (8 gerakan, 5 Terverifikasi, 3 BELUM TERAMATI); parallax scroll terverifikasi, hover foto tanpa perubahan, klik foto → /focus/?rel=36; toggle GRID/LIST masih belum teramati.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/05--/soratakahashihouse-com/)
# terhadap dokumen spesifikasi Fase 2 (replika-soratakahashihouse-com-spesifikasi.md)
# dan berkas observasi (godly-research-2026-11-22.md bagian 5 dan
# godly-fase-0-batch1-2026-11-22.md bagian 05), termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage/Overview, 9.654 byte), work.html (2.885 byte), contact.html (2.022 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Sora Takahashi House", "OVERVIEW", "WORK", "CONTACT ME", "WELCOME", "GRID", "LIST",
  "21-07_APULIA", "24-07_LAGO DI GARDA", "19-04_LANZAROTE", "25-08_LANDES",
  "22-08_ADRIA", "ST_18-01_VIF…", "_DSC…", "© 2026", "IN", "LI").
- Yang paling merusak kemiripan: foto asli diganti kotak warna/gradien berlabel
  (tidak bisa disalin mentah — berhak cipta), dan isi halaman WORK serta CONTACT ME
  tidak tercatat dalam observasi sehingga kedua halaman itu hanya berisi navigasi
  + daftar nama shoot yang tercatat + penanda "[Content not recorded in observation]".

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero / kolase | Foto asli: editorial portraits, landscape, dua kuda, kursi, wanita berbaju merah — kolase tersebar/mengambang berbagai ukuran dan rotasi | Semua foto diganti kotak warna/gradien berlabel nama shoot/subjek yang tercatat | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Work | Seluruh halaman | Isi halaman WORK (tidak tercatat dalam observasi ini) | Hanya heading "WORK" + daftar 10 nama shoot yang tercatat + penanda "[Content not recorded in observation]" | Observasi ulang halaman WORK dan salin isi verbatim (teks, gambar, susunan), lalu bangun ulang halamannya | High |
| 3 | Contact | Seluruh halaman | Isi halaman CONTACT ME — email, telepon, alamat, atau form (tidak tercatat dalam observasi ini) | Hanya heading "CONTACT ME" + penanda "[Content not recorded in observation]" | Observasi ulang halaman CONTACT ME dan salin isi verbatim, lalu bangun ulang halamannya | High |
| 4 | Homepage | Grid foto / proyek | Tiap foto menaut ke tampilan proyek/detail (isi dan URL halaman proyek/detail tidak tercatat) | Tiap foto menaut ke work.html (bukan halaman proyek/detail) | Observasi ulang: klik foto, catat URL dan isi halaman proyek/detail, lalu bangun halaman-halaman itu | High |
| 5 | Semua halaman | Navigasi — tautan sosial | IN / LI menaut ke profil Picturegram dan Linkline (URL persis tidak tercatat) | IN → https://soratakahashihouse.example dan LI → https://soratakahashihouse.example (URL generik, BUKAN profil asli) | Observasi ulang dan ganti dengan URL profil yang sebenarnya | Medium |
| 6 | Homepage | Hero / kolase | Kolase mengambang/parallax tersirat saat scroll/mouse — sifat pastinya (scroll vs mouse, jarak, kecepatan) tidak tercatat | Drift parallax lembut saat mousemove + scroll (jarak/kecepatan adalah pendekatan, bukan hasil observasi) | Amati efek parallax yang sebenarnya (apakah mengikuti mouse, scroll, atau keduanya; seberapa jauh) dan samakan | Medium |
| 7 | Homepage | Toggle GRID / LIST | Toggle GRID / LIST mengubah tampilan daftar gambar; state default tidak tercatat | Toggle berfungsi (GRID = grid 3 kolom, LIST = daftar baris); default GRID (ASUMSI, bukan hasil observasi) | Verifikasi state default toggle di situs asli dan samakan | Medium |
| 8 | Homepage | Daftar gambar | Daftar gambar panjang — hanya 10 nama yang tercatat; jumlah total, urutan lengkap, dan nama-nama lain tidak tercatat | Galeri berisi tepat 10 item yang tercatat itu, dalam urutan seperti di catatan | Observasi ulang daftar lengkap (jumlah total + urutan + semua nama) dan lengkapi galeri | Medium |
| 9 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (grid 2 kolom di bawah 700 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Homepage | Loader | Tidak ada loader yang tercatat dalam observasi ini | Replika tidak punya loader | Sudah sesuai — tidak ada perbaikan, selama observasi ulang mengonfirmasi memang tidak ada loader. Bila ternyata ada loader, bangun sesuai observasi | Low |
| 11 | Semua halaman | Tipografi | Heavy condensed grotesque untuk nama + small sans untuk UI; tidak ada nama font yang dipublikasikan | Font sistem (sans Narrow/system sans/sans + system sans) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi (~#F5F0E6 latar, ~#111111 teks) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur banyak halaman: homepage/Overview + Work + Contact, navigasi antar-halaman berfungsi.
- Navigasi atas: "WELCOME" kiri-atas, "OVERVIEW" / "WORK", "CONTACT ME", "IN" / "LI".
- Hero: latar warm off-white/cream, kolase foto persegi panjang tersebar/mengambang berbagai ukuran dan rotasi, wordmark raksasa hitam condensed bold uppercase "Sora Takahashi House" di tengah di atas kolase, tanda "+" kecil di tengah atas.
- Toggle GRID / LIST di homepage, berfungsi mengubah tampilan.
- Daftar gambar dinamai berdasarkan shoot/tanggal, verbatim: "04", "05", "06", "ST_18-01_VIF…", "_DSC…", "21-07_APULIA", "24-07_LAGO DI GARDA", "25-08_LANDES", "22-08_ADRIA", "19-04_LANZAROTE" — termasuk tanda "…" pada nama yang terpotong di catatan, tidak dilengkapi dengan tebakan.
- Baris "© 2026" di tampilan hero; tidak ada footer lain yang dibuat.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga/feed, video, audio, peta, 3D, embed, login/paywall, toggle gelap/terang, pengalih bahasa, form, popup, banner cookie, newsletter, keranjang, atau tombol CTA di hero.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10 (isi Work, isi Contact, halaman proyek/detail, URL sosial, parallax, default toggle, daftar gambar lengkap, layout tablet/mobile, keberadaan loader).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada data live di situs ini — konten statis; tidak ada snapshot yang perlu dicatat.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in kotak warna/gradien berlabel dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Isi halaman WORK dan CONTACT ME tidak tercatat dalam observasi — replika tidak mengarang isinya dan mencatatnya sebagai perbedaan (item 2 dan 3).
