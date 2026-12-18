# Laporan Beda — Iris Lindholm Plus (gabungan No. 568, DPS #368)

Perbandingan antara situs asli (laporan inspeksi batch 74) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load intro | Layar hitam "HELLO" kiri-bawah + "WORLD" kanan-atas, lalu invert ke hero putih; terjadi di kedua load | Intro hitam dengan "HELLO"/"WORLD" (moveUp 0.85s, delay 0.45s; keluar moveUpOver 0.45s; overlay fade 0.75s), lalu hero putih | Tidak — durasi terukur §8A baris 1 |
| 2 | Homepage | Scroll — portrait anaglyph + frame bersarang | Layer portrait dan frame bersarang bergeser saat scroll | Lapisan merah/cyan digeser berlawanan arah secara statis; frame bersarang sebagai lapisan tengah | Tidak — geser mengikuti scroll tidak diberi durasi (baris 2 "tidak tercatat") |
| 3 | Homepage | Scroll — judul work miring/skew | Judul work miring/skew saat lewat | Skew mengikuti posisi scroll via JS, tanpa transisi berdurasi | Tidak — durasi baris 2 "tidak tercatat" |
| 4 | Homepage | Custom cursor | Disc hitam + pusat putih mengikuti pointer | Disc ring hitam + dot putih mengikuti pointer (0.35s ease-in-out) | Tidak — durasi terukur §8A baris 3 |
| 5 | Homepage | Hover — "GREEN MEADOW" | Di-hover 2×; tidak ada perubahan terlihat | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati (§8A BELUM TERAMATI) |
| 6 | Homepage | Hero | "CREATIVE FRONTEND DEVELOPMENT" / "Iris Lindholm Plus" / "GET IN TOUCH" | Dibangun apa adanya | Tidak |
| 7 | Homepage | About | Paragraf "I'VE SPENT THE LAST 7+ YEARS ..." | Dibangun apa adanya | Tidak |
| 8 | Homepage | Daftar work | 10 judul + tahun (EVERLAND 2021 … MOBILEPAY 2017) | Dibangun apa adanya, satu judul besar per layar | Tidak |
| 9 | Homepage | UIA2023 | Gambar dengan teks "A GLOBAL MOVEMENT AROUND SUSTAINABLE ARCHITECTURE" | Dibangun sebagai teks di dalam kartu gambar + catatan §11 | Tidak — teks gambar (preseden tipografi grafis) |
| 10 | Homepage | Lokasi/footer | "CURRENTLY BASED IN DENMARK ...", "AVAILABLE FOR WORK: NOV, 2026", "Iris Lindholm Plus", "MAIL • TWITTER • LINKEDIN", "2026 ALL RIGHTS RESERVED" | Dibangun apa adanya | Tidak |
| 11 | Halaman kedua | gmeadow.com | Chrome privacy error ("Your connection is not private", "NET::ERR_CERT_COMMON_NAME_INVALID") — tidak dilanjutkan | Tidak dibangun; hanya didokumentasikan di §9 | Tidak — eksternal, tidak pernah tampil |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto anaglyph merah/cyan asli: aset gambar; build memakai dua lapisan placeholder berlabel yang digeser (merah dan cyan) + frame bersarang placeholder.
- Isi tiap proyek work: tidak ada halaman proyek yang dibuka dalam sesi ini; hanya judul + tahun yang dibangun.
- Isi gmeadow.com: tidak pernah tampil karena Chrome privacy error; tidak dibangun.
- Utilitas Tailwind (animate-spin 1s, duration-*, delay-*, ease-*, hover:*) semuanya 0 dipakai di atribut class homepage — tidak ada satu pun yang dipakai di build atau dipetakan ke §8A.
- revealLines .8s + stagger .1s adalah kandidat judul reveal, BUKAN tilt/skew/layer shift — tidak dipakai untuk §8A baris 2.
