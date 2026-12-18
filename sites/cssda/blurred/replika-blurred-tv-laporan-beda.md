# Laporan Beda — Monolith Atelier Collective (gabungan No. 610)

Perbandingan antara situs asli (laporan inspeksi batch 82) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero | Video/loop bergerak — posisi figur berubah antar screenshot (kaki dan tangan muncul di kiri bawah di frame kemudian, tas sedikit berayun), framing tetap sama | Gerak animasi CSS stand-in: siluet gelap + tas merah bergeser perlahan, loop 12 detik (nilai dinyatakan §11) | Tidak — §8A baris 1 Terverifikasi, "tidak tercatat"; durasi asli tidak tercatat |
| 2 | Homepage | Hover blur nav | Item yang di-hover tetap tajam dan putih, tiga lainnya blur dan abu-abu putih ("ABOUT" tajam saat hover ABOUT; "WORKS" tajam saat hover WORKS) | Hover state: item yang di-hover tajam, lainnya blur + abu-abu putih; kursor pointer | Tidak — §8A baris 2 BELUM, perubahan state tanpa gerak |
| 3 | Homepage | Scroll | Scroll ke bawah (2×), End, PageDown tidak menghasilkan gerakan sama sekali | Homepage viewport tetap, tidak bisa di-scroll | Tidak — §8A baris 3 BELUM |
| 4 | Works | Carousel scroll | Scroll memajukan carousel: counter 1/6 → 4/6 (scroll bawah), lalu 4/6 → 2/6 (scroll atas); halaman sendiri tidak scroll | Wheel di view Works memajukan carousel mengikuti urutan teramati (turun 1/6 → 4/6, naik 4/6 → 2/6) | Tidak — §8A baris 4 Terverifikasi, "tidak tercatat" |
| 5 | Works | Hover blur | Perilaku hover blur sama seperti homepage | Hover state yang sama di view Works | Tidak — §8A baris 5 BELUM |
| 6 | Homepage | Teks | HANYA 5 kata: "ABOUT", "SERVICES", "WORKS", "TALENTS", "Monolith Atelier Collective" | Dibangun apa adanya — tidak ada teks lain di homepage | Tidak |
| 7 | Works | Item terlihat | 1/6 "RICHARD MILLE" / "SERENAY SARIKAYA"; 2/6 "DINH VAN" / "SS26"; 4/6 "MAISON KITSUNÉ" / "CASETIFY"; masing-masing "[HOUSE OF PRODUCTION]" + counter | Dibangun sebagai view kedua (klik "WORKS"); hanya item 1/6, 2/6, 4/6 | Tidak |
| 8 | Works | Filmstrip | Kolom filmstrip vertikal foto warna tajam, terpotong tepi atas/bawah viewport apa adanya | Placeholder berlabel dengan deskripsi foto dari §7 spec; kolom bisa di-scroll internal, foto tetap terpotong tepi | Tidak — foto asli diganti placeholder (§11) |
| 9 | Semua | Wordmark | "Monolith Atelier Collective" di tengah tepi paling bawah (homepage) dan tengah bawah (Works) | Dibangun apa adanya; klik "Monolith Atelier Collective" di Works kembali ke homepage | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A baris 1, Terverifikasi, "tidak tercatat"): tidak ada tag `<video>` di HTML statis dan nol durasi/animasi CSS (kandidat terminal-only — hero adalah canvas WebGL); build memakai animasi gerak CSS stand-in (loop 12 detik, dinyatakan di §11 spec, §11 prompt, dan laporan ini), bukan video asli.
- Carousel Works (§8A baris 4, Terverifikasi, "tidak tercatat"): tidak ada markup Works/counter di HTML statis dan nol nilai animasi/transisi di CSS (kandidat terminal-only); build memakai wheel handler tanpa durasi, mengikuti urutan counter yang teramati.
- Hover blur (§8A baris 2 dan 5, BELUM): perubahan state tanpa gerak; build memakai hover state tanpa durasi.
- Foto hero dan foto filmstrip asli tidak bisa dipakai — diganti bidang blur gelap + siluet (hero) dan placeholder berlabel (filmstrip), teks tetap verbatim.
- Item Works 3/6, 5/6, dan 6/6 tidak terlihat di screenshot mana pun — tidak dibangun.
- Isi di balik "ABOUT", "SERVICES", dan "TALENTS" tidak dibuka saat observasi — tidak dibangun.
- Tidak ada cookie banner / pop-up newsletter / widget chat terlihat — tidak dibangun.
