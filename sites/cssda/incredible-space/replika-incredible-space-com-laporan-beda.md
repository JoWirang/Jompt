# Laporan Beda — Primer Lab Co Space (gabungan No. 597)

Perbandingan antara situs asli (laporan inspeksi batch 80) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — fade in dari hitam | Halaman fade in dari hitam, beberapa detik | Fade in saat load: judul title-in 1.3 detik cubic-bezier(.33,1,.68,1) delay 1.3 detik; dial fade-in 0.9 detik ease-out; panel door-rise 0.8 detik | Tidak — gerakan Terverifikasi dengan durasi terukur dari inspeksi terminal |
| 2 | Homepage | Hover panel | Panel terang/bersinar + caption fade in di bawah | Hover: border-color 0.4 detik, box-shadow 0.5 detik, door-light opacity 0.5 detik, caption rise 0.7 detik cubic-bezier(.2,0,.2,1) | Tidak — gerakan Terverifikasi dengan durasi terukur dari inspeksi terminal |
| 3 | Homepage | Hover — caption berganti | Caption berganti mengikuti panel yang di-hover | Swap instan tanpa animasi | Tidak — swap instan (§8A BELUM) |
| 4 | Homepage | Warna sinar hover | Time kuning hangat, Cause biru pucat, Gravity teal, Perception ungu | Keempatnya dibangun sesuai warna teramati; Scale/Form/Paths memakai sinar emas netral (stand-in) | Tidak — warna sinar V–VII tidak teramati, stand-in diungkap §11 |
| 5 | Homepage | Caption hover | Hanya Time/Cause/Gravity/Perception teramati | Hanya keempat caption itu yang dibangun; hover V–VII tidak menampilkan caption | Tidak — caption Scale/Form/Paths tidak teramati (§12) |
| 6 | Homepage | Dial jam | Dial samar dengan angka Romawi, dekorasi statis | Dial samar dengan angka Romawi, statis, tanpa tick | Tidak — bukan jam live |
| 7 | Homepage | Gambar pohon Natal | Gambar kecil di tepi kanan panel Paths, tanpa teks | Tidak dibangun | Tidak — link/teks tidak teramati (§12) |
| 8 | Homepage | Seal draw 1.01 detik (§8A baris 1) | Nilai CSS terukur untuk `#brand .seal` | Tidak dirender sebagai elemen terpisah — tidak ada elemen seal yang teramati di screenshot | Tidak — nilai tetap tercatat di §8A; tidak ada elemen visual yang bisa dipetakan |
| 9 | Halaman kedua | Time /spatial-reveries/ | Loader ~14 detik (segitiga emas, "不可思议空间", "I · 时间", garis progress); konten tidak pernah muncul | Tidak dibangun sama sekali | Tidak — PARTIAL, isi tidak pernah tampil (§9/§12) |
| 10 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Caption hover Scale, Form, dan Paths: tidak teramati (§12) — tidak dikarang.
- Isi halaman kedua Time: tidak pernah tampil di screenshot (§9/§12).
- Loader halaman kedua: loading indicator, tidak dibangun (§8A BELUM).
- Gambar pohon Natal: link/teks tidak teramati (§12).
- Nilai terminal yang TIDAK dipetakan ke §8A dan TIDAK dipakai di build: animasi masuk caption `rise .7s` + delay 80ms untuk baris 3 (itu animasi masuk, bukan durasi swap); tidak ada aturan loader/progress di CSS homepage untuk baris 4 — tercatat di section INSPEKSI TERMINAL pada prompt final.
- Durasi di build yang BUKAN nilai terukur situs: tidak ada — semua durasi gerak di build (baris 1–2 §8A) adalah nilai terukur dari inspeksi terminal; sinar emas panel V–VII adalah stand-in warna, bukan durasi.
