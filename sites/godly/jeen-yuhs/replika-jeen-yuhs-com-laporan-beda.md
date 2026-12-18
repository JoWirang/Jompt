# Laporan Beda — Beacon Learning East (gabungan No. 341)

Perbandingan antara situs asli (laporan inspeksi batch 29 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layar hitam | Halaman seluruhnya hitam di setiap screenshot, tanpa teks/gambar yang terlihat | Latar hitam penuh, tanpa konten terlihat setelah loader | Tidak — sesuai yang teramati |
| 2 | Homepage | Layar loading | "LOADING" dengan persentase naik 0% ke 17% lalu macet (masih 17% setelah 20 detik tambahan); setelah reload loader hilang | "LOADING" dengan persentase yang naik 0% ke 17% lalu berhenti di 17% | Tidak — kecepatan hitungan tidak terukur, jadi tidak diklaim sebagai durasi |
| 3 | Homepage | Video | Browser melaporkan "5 videos" dengan catatan "unable to play media"; tidak ada video yang terlihat atau terdengar | Tidak ada video di build | Tidak — video tidak pernah terlihat |
| 4 | Homepage | Teks struktur halaman | "Home.", "ENTER EMAIL", ">", "TERMS & CONDITIONS", "PRIVACY POLICY", "Toggle audio", konten main "1" — hanya ada di struktur halaman, tidak terlihat di layar | Tidak ada di build sebagai teks terlihat | Tidak — teks page-data (§12), bukan teks terlihat |
| 5 | Homepage | Header / navigasi | Tidak ada menu navigasi yang terlihat di layar | Tidak ada header/navigasi terlihat di build | Tidak |
| 6 | Homepage | Footer | Footer ada dalam struktur halaman; tidak ada teks footer yang terlihat | Tidak ada footer terlihat di build | Tidak |
| 7 | Terms | Halaman /terms/ | Layar hitam yang sama, item header/footer yang sama, area main kosong; tidak ada teks terms yang terlihat | Tidak ada tampilan /terms/ terpisah di build (tidak ada konten terlihat untuk direplika) | Tidak — tidak ada teks terms yang terlihat |
| 8 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 9 | Semua | Audio | Struktur halaman mencantumkan "Toggle audio"; tidak ada audio yang terdengar | Tidak ada elemen audio di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Konten video: lima video tidak pernah termuat ("unable to play media"); HTML mentah bahkan tidak mengandung tag `<video>` atau `<img>` (media dimuat lewat JS) — tidak ada pengalaman video yang bisa direplika.
- Teks terms: halaman /terms/ kosong di layar — tidak ada teks untuk direplika.
- Teks struktur halaman (header/footer): hanya ada di struktur halaman, penempatannya tidak terverifikasi di layar — masuk §12 saja.
- Durasi loader: tidak ada nilainya di CSS; angka "22%" / "100%" di HTML mentah tidak pernah terlihat di layar — tidak direplika.
- Nilai durasi terminal (reveal .7s/.75s, slide 1s) tidak dipetakan ke baris §8A mana pun karena animasi itu tidak pernah terlihat di browser.
