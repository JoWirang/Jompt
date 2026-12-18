# Laporan Beda — Ridgeline Collective World (gabungan No. 631)

Perbandingan antara situs asli (laporan inspeksi batch 87) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | "Italiano" | Kanan atas; hover tanpa perubahan terlihat | Dibangun apa adanya; hover tanpa perubahan | Tidak — §8A BELUM |
| 2 | Homepage | Beruang | Beruang kartun besar cokelat di tengah; "Ridgeline Collective" di layar kecil di perutnya | Placeholder berlabel dengan deskripsi beruang; "Ridgeline Collective" di layar perut | Tidak — gambar asli tidak bisa dipakai |
| 3 | Homepage | Heading | "The world of Ridgeline Collective is ready!" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Tombol "Enter the world →" | Tombol pill gelap; hover memunculkan outline oranye hangat (perubahan warna, tanpa gerak) | Dibangun apa adanya; hover menampilkan outline oranye, tanpa gerak | Tidak — §8A BELUM |
| 5 | Homepage | "Best with the sound on" | Catatan kecil di bawah tombol | Dibangun apa adanya sebagai teks; TANPA audio | Tidak — tanpa audio (§11) |
| 6 | Homepage | Scroll | Tidak ada efek — 4× scroll penuh tidak mengubah view | Satu view penuh; scroll tidak mengubah apa-apa | Tidak — §8A BELUM |
| 7 | View meadow | Klik "Enter the world →" | View berganti ke meadow 3D, URL tetap; tukar view instan, transisi tidak teramati | Klik mengganti view ke meadow; ganti view instan tanpa transisi | Tidak — §8A BELUM |
| 8 | View meadow | Adegan meadow | Meadow 3D lebar: jalan setapak, pepohonan, pagar, air terjun, sungai dan jembatan, roket di kiri, beruang kecil di tengah | Placeholder berlabel dengan deskripsi adegan; "Ridgeline Collective" kecil di perut beruang | Tidak — gambar asli tidak bisa dipakai |
| 9 | View meadow | Signpost | Papan penunjuk tidak terbaca | Tidak dibangun | Tidak — tidak terbaca (§12) |
| 10 | Homepage | Cookie strip | Kotak kecil di tengah halaman (teks persetujuan analitik) | Tidak dibangun | Tidak — §12 saja |
| 11 | Homepage | Gambar beruang | Di-flag unavailable (220 × 312 piksel) pada kedua load, meskipun terlihat di screenshot | Placeholder berlabel | Tidak — gambar asli tidak bisa dipakai (§11) |

## Yang tidak bisa direplika (dan kenapa)

- §8A 0/4 — tidak ada baris Terverifikasi, tidak ada fill durasi, tidak ada stand-in. Semua baris BELUM ("tidak tercatat"): hover tombol outline oranye, hover "Italiano", klik ganti view, dan scroll.
- Nilai terminal kandidat TIDAK dipakai di §8A: transisi `.start` `.15s`, cincin `start-ring 2.4s`, fade ganti view `.45s`/`.5s`/`.7s` — semuanya tidak dipetakan karena baris §8A-nya BELUM (lihat catatan pemetaan di section terminal prompt final).
- "Best with the sound on" (§11): build TANPA audio — nol elemen audio — sesuai catatan drafting.
- Cookie strip (§12): TIDAK dibangun; teksnya hanya dicatat di spec §12.
- Papan penunjuk (signpost) di view meadow tidak terbaca — tidak dibangun.
- Bentuk Italia tombol "Entra nel mondo" dari HTML statis (inspeksi terminal) bukan yang teramati — tidak dibangun.
- Elemen terminal-only (intro logo `il-pop 1s` / `il-shine 1.3s` / `il-out .85s`, animasi `rt-*` / `cp-*` / `hc-*` / `wd-coin` / `arcload`) tidak teramati di screenshot — tidak dibangun.
- Beruang dan meadow asli tidak bisa dipakai — build memakai placeholder berlabel dengan deskripsi adegan.
