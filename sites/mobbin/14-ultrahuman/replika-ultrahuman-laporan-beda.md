# LAPORAN PERBEDAAN — Replika vs Screen Asli: SignalBoard Two
# ScreenVault: https://signalboardtwo.example
# JENIS: SATU screen aplikasi mobile — health dashboard (bukan website)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/14-ultrahuman/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-ultrahuman-spesifikasi.md) dan berkas observasi
# (screenvault-research-2-2026-11-22.md §3, screenvault-fase-0-batch2-2026-11-22.md §14),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs capture ScreenVault dibuka bersamaan) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 10). Semua
# perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen portrait, 7,5 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("SignalBoard Two", "SUN 6 JUL", "TODAY", "Follicular Phase · Cycle Day 7",
  "Brain chemistry shifts, leading to a boost in…", "MOVEMENT", "Locked",
  "Your movement index will be unlocked after one hour of waking up or minimum 500 steps.",
  "SignalBoard Two", "No data", "Not enough data to calculate index", "SLEEP DEBT",
  "No sleep data available to compute debt for today.", "SIGNAL AGE", "Calibrating",
  "Signal Age is calibrating — needs a minimum of 2 weeks of Ring data to unlock.",
  "CYCLE TRACKING", "RING", "METABOLISM", "HOME", "ZONES", "PROFILE").
- Angka "83" muncul 0 kali di build — benar, skor 83 tidak terlihat di capture dan
  tidak dimasukkan sebagai nilai yang tampil.
- Yang paling merusak kemiripan: sub-baris kartu cycle terpotong (kelanjutannya tidak
  diketahui) dan posisi/nilai grafik cincin merah-hijau tidak terverifikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Kartu cycle — sub-baris | "Brain chemistry shifts, leading to a boost in…" terpotong di tepi kanan; kelanjutan kalimat tidak terbaca | Sub-baris yang sama, dipotong dengan ellipsis di tepi kartu | Observasi ulang capture ScreenVault (crop diperbesar) untuk membaca kelanjutan kalimat; bila tetap terpotong, biarkan terpotong. Jangan mengarang kelanjutannya | High |
| 2 | Screen | Kartu cycle — grafik cincin | Grafik cincin melingkar kecil merah/hijau ada di screen, tapi posisi persis, ukuran, dan nilainya tidak terverifikasi | Cincin merah/hijau kecil ditempatkan di kanan kartu cycle, sebelum chevron (posisi ASUMSI) | Verifikasi posisi dan nilai cincin dari capture ScreenVault; pindahkan/sesuaikan bila berbeda | Medium |
| 3 | Screen | Status bar | "9:41" di kiri; ikon sinyal/Wi-Fi/baterai di kanan tidak dicatat di research | Hanya "9:41" di kiri; sisi kanan kosong | Verifikasi ikon status bar dari capture; tambahkan hanya yang terverifikasi | Low |
| 4 | Screen | Ikon | Ikon orang berlari (MOVEMENT), jam pasir (SIGNAL AGE), ikon seperti target (baris tanggal), ikon rumah (tab HOME) — bentuk persis tidak terverifikasi detailnya | Glyph SVG generik yang paling mirip | Bandingkan berdampingan dengan capture; sesuaikan bentuk ikon bila berbeda | Low |
| 5 | Screen | Tab bar — item aktif | Item mana yang aktif/terpilih tidak terverifikasi secara eksplisit | Kelima label tampil dengan warna yang sama, tanpa penanda aktif | Verifikasi item aktif dari capture; beri penanda aktif hanya bila terverifikasi | Low |
| 6 | Screen | Tipografi | Sans-serif bersih; tidak ada nama font yang dipublikasikan | Font sistem (-apple-system / Helvetia / Aerial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 7 | Screen | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 8 | Screen | Interaksi | Model interaksi chevron (baris tanggal, kartu cycle), tombol "+" (Cycle Tracking), dan tab bar tidak terverifikasi (capture statis) | Tombol "+" adalah <button> tanpa aksi; chevron dan tab tidak punya handler | Tidak ada perbaikan tanpa observasi interaksi di aplikasi asli — jangan mengarang perilaku | Low |
| 9 | Screen | Situs live | signalboardtwo.example redirect ke /id/ dengan top bar, banner Black Friday, dan hero yang masih pending | Situs live TIDAK direplikasi — replika meniru capture ScreenVault, bukan situs live | Bukan perbaikan — sudah sesuai tugas; situs live hanya referensi | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Status bar "9:41"; header "SignalBoard Two" (kapital kecil, abu-abu, tengah).
- Baris tanggal: "SUN 6 JUL" (redup, kiri), "TODAY" + chevron (tengah), ikon seperti target (kanan).
- Kartu cycle: "Follicular Phase · Cycle Day 7" ("Follicular Phase" hijau pucat) + sub-baris terpotong + chevron.
- Kartu MOVEMENT: "Locked" + "Your movement index will be unlocked after one hour of waking up or minimum 500 steps." (dengan ikon orang berlari).
- Kartu SignalBoard Two: "No data" + "Not enough data to calculate index" — tanpa skor, durasi, atau grafik siklus.
- Kartu SLEEP DEBT: "No data" + "No sleep data available to compute debt for today."
- Kartu SIGNAL AGE: "Calibrating" + "Signal Age is calibrating — needs a minimum of 2 weeks of Ring data to unlock." (dengan ikon jam pasir).
- Baris CYCLE TRACKING + tombol bulat abu-abu "+".
- Tab bar bawah (gelap): "RING", "METABOLISM", "HOME" (ikon rumah, tengah), "ZONES", "PROFILE".
- Layout: satu screen portrait, latar hitam, kartu abu-abu gelap dengan outline tipis, tanpa frame ponsel.
- Yang TIDAK ADA tetap tidak ada: tidak ada skor 83, durasi tidur, grafik siklus, form, tombol CTA, popup, banner, login, harga, pagination, atau footer situs.
- Konflik deskripsi ScreenVault (skor 83) TIDAK dimasukkan ke build sebagai nilai tampil — hanya dicatat di §12 spesifikasi dan di laporan ini.

## Sisa pekerjaan verifikasi
10. Perbandingan berdampingan LIVE (replika vs capture ScreenVault dibuka bersamaan, diperiksa baris demi baris) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
11. Observasi ulang untuk menutup item 1, 2, 3, 5 (kelanjutan sub-baris cycle, posisi/nilai cincin, ikon status bar, item tab aktif).

## Batasan yang jujur
- Isi di balik login/paywall: tidak berlaku — screen terlihat di ScreenVault tanpa sign-in.
- Data live: semua teks/angka adalah snapshot 22 Nov 2026 dari capture ScreenVault, bukan data live.
- Foto/gambar berhak cipta: tidak ada foto di screen ini; ikon diganti glyph/siluet yang paling mirip (item 4).
- Perilaku di ukuran layar lain dan model interaksi tidak teramati — ditulis "unverified" di spesifikasi, bukan ditebak.
- Replika meniru capture ScreenVault, BUKAN situs live signalboardtwo.example (item 9).
