# Laporan Beda — Margin Journal Nine (gabungan No. 952)

Perbandingan antara situs asli (laporan inspeksi batch 151) dan build replika di `index.html`. PARTIAL — grup cookie #34: observasi di-STOP di dialog cookie.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "MENU", "CONTACT" (blok merah kanan atas), "EN" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | Foto full-bleed struktur lattice baja-kaca biru; tagline "Soaring together on the wings of creativity with architects, designers and artists"; "Margin Journal Nine" | Dibangun apa adanya (foto sebagai placeholder [GAMBAR] struktur lattice baja-kaca biru) | Tidak |
| 3 | Homepage | Hero render | Ter-render terlambat (putih dulu, foto kemudian) | Dibangun dalam keadaan ter-render (foto terlihat) + §11 | Tidak |
| 4 | Homepage | Kemunculan kartu cookie | Hanya tepi atas kartu terlihat di screenshot pertama; tanpa mid-transition tertangkap | Dialog cookie TIDAK dibangun — teks §12 saja (§11) | Tidak — §8A r1 BELUM |
| 5 | Homepage | Hover, halaman kedua, scroll bawah | TERTUNDA — tidak pernah dicoba (observasi di-STOP di dialog cookie) | TIDAK dibangun + §11 | Tidak |
| 6 | Homepage | Badge reCAPTCHA | Badge kecil terlihat di kanan bawah | TIDAK dibangun + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Dialog cookie (§8A r1, BELUM; §12): dialog putih menutupi sebagian hero, tidak diklik, observasi di-STOP — teks §12 saja, TIDAK dibangun. Terminal-only: dialog muncul tertunda 5 detik setelah load (`setTimeout 5000` ms di homepage), lalu muncul instan tanpa transisi — kandidat, BUKAN terpetakan; status parent BELUM, durasi §8A tetap "tidak tercatat".
- Hover, halaman kedua, scroll bawah (§11): tertunda karena observasi di-STOP — TIDAK dibangun.
- Badge reCAPTCHA (§11): widget eksternal kecil di kanan bawah — TIDAK dibangun.
- Tidak ada teks homepage lain yang teramati selain header, tagline, dan nama perusahaan.
