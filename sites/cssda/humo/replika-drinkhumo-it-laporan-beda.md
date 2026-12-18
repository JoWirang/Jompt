# Laporan Beda — Harbor Craft Press (gabungan No. 587)

Perbandingan antara situs asli (laporan inspeksi batch 78) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — botol jatuh lalu menetap miring | Di setiap load/reload botol jatuh di atas huruf raksasa lalu menetap miring | Botol jatuh dari atas lalu menetap miring saat load (durasi stand-in — lihat bawah) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 2 | Homepage | Scroll — botol + heading | Botol miring/berputar/bergerak; heading besar saling tumpang tindih dan melintas, kadang saling menutupi | Botol miring/berputar mengikuti posisi scroll (JS); heading melintas mengikuti scroll | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" (scroll-linked, tanpa durasi tetap) |
| 3 | Homepage | Scroll — badge bergelombang kuning "Harbor Craft Press" | Badge bergerak ikut scroll | Badge bergerak mengikuti posisi scroll (JS) | Tidak — gerakan Terverifikasi; durasi asli "tidak tercatat" |
| 4 | Homepage | Hover "Scopri di più" / "Contatti" | Tidak ada perubahan warna | Tombol statis saat hover (tanpa perubahan) | Tidak — §8A BELUM; CSS punya scale/teks bergulir tapi observasi tidak melihat perubahan — konflik dicatat §11 |
| 5 | Homepage | Second view "Scopri di più" | Klik scroll 1.505 px ke intro; wordmark "Harbor Craft Press" terpusat di atas, "Contatti" kanan atas | Klik "Scopri di più" scroll ke section intro (second view); header intro menampilkan "Harbor Craft Press" + pil "Contatti" | Tidak |
| 6 | Homepage | Pita "AWD" | Pita diagonal kuning "AWD" kiri atas | Pita "AWD" dibangun sebagai teks diagonal | Tidak — pita penghargaan, catatan §11 |
| 7 | Homepage | Botol + label | Botol asli dengan label verbatim | Placeholder berlabel "[GAMBAR] Botol Harbor Craft Press" dengan label verbatim | Tidak — botol asli adalah aset gambar |
| 8 | Homepage | Teks terpotong | "PEPE T…", "SENZA Z…", "DI PRO…", "PROFONDITÀ …", "… AVERE IL SAPORE DI UN COMPROMESSO." | Tidak dibangun lengkap; dicatat §12 | Tidak — teks terpotong, jangan dilengkapi |
| 9 | Homepage | FAQ / testimoni / footer | Tidak teramati (halaman terus kembali ke hero) | Tidak dibangun | Tidak — PARTIAL, dicatat §12 |
| 10 | Semua | Warna/font | Krem, oranye terang, kuning; font situs asli | Warna deskriptif (nama warna), font generik sans-serif | Tidak — hex/font hanya di section INSPEKSI TERMINAL pada prompt final |

## Yang tidak bisa direplika (dan kenapa)

- Botol dan foto asli: aset gambar; build memakai placeholder berlabel dengan label botol verbatim.
- FAQ, testimoni, dan footer: tidak teramati legibel di screenshot mana pun (PARTIAL) — tidak dikutip dan tidak dibangun (§12).
- Teks terpotong: tidak dilengkapi (§12).
- H1 screen-reader-only "Harbor Craft Press, la nuova bevanda umami": hanya data halaman, tidak terlihat di screenshot — tidak dibangun.
- Durasi stand-in di build (BUKAN nilai terukur situs, diungkap di §11 spesifikasi): botol jatuh 0,9 detik; botol miring/berputar dan badge mengikuti posisi scroll lewat JS (tanpa durasi tetap); heading melintas mengikuti scroll. Durasi asli "tidak tercatat" di §8A; tidak ada nilai CSS yang dipetakan ke baris §8A mana pun (gerakan botol/badge murni scroll-linked via JS).
- Konflik hover: CSS `.btn:hover` scale(1.045) + teks bergulir 0,55 detik, tapi observasi tidak melihat perubahan warna — baris §8A (d) tetap BELUM; durasi CSS hanya tercatat di section INSPEKSI TERMINAL, tidak dipakai di build.
- Nilai ambient CSS (`curtain-wave`/`curtain-still` 0,8 detik, `curtain-drift` 5 detik, `pattern-drift` 30 detik) terukur tapi bukan baris §8A — hanya tercatat di section INSPEKSI TERMINAL, tidak dipakai di build.
- Tidak ada jam live/counter; tidak ada video yang terlihat diputar.
