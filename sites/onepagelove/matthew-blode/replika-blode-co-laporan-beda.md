# Laporan Beda — Cinder Press 77 (gabungan No. 529)

Perbandingan antara situs asli (laporan inspeksi batch 66) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Statement kata-per-kata | Kata berubah pucat/transparan menjadi putih pekat satu per satu mengikuti scroll | Sama, opacity per kata diubah JavaScript mengikuti scroll (kata awal 1, berikut 0.2 sesuai nilai inline terukur); tanpa durasi transisi | Tidak — §8A "tidak tercatat" |
| 2 | Homepage | Kartu fade/un-blur | Kartu memudar dan hilang blur-nya saat masuk viewport; kartu di bawah viewport masih blur | Sama via IntersectionObserver; transisi opacity + blur 600 ms ease, dari blur 4px menjadi 0 — STAND-IN (nilai tidak terukur) | Tidak — stand-in di-disclose di §11 spec dengan nilai aktualnya |
| 3 | Homepage | Hover "See my work" | Pil putih teks biru menjadi pil biru pekat teks putih (colour swap) | Sama, perubahan instan tanpa transisi | Tidak — durasi 150 ms (hover 500 ms) dari terminal tetap terminal-only; §8A tetap BELUM |
| 4 | Homepage | Langit ikut scroll | Senja peach/oranye menjadi siang biru bermatahari, lalu malam gelap berbintang | Empat lapis gradien (senja, siang, senja kedua, malam) dengan opacity mengikuti scroll via JavaScript; matahari dan bintang statis | Tidak — foto langit asli diganti gradien; bintang tanpa kelip karena kelip tidak terverifikasi (durasi kelip 3.7s/5.3s tetap terminal-only) |
| 5 | Homepage | Teks kartu "me&u" | Blur di screenshot, tidak dikutip | Tidak dibangun | Tidak — tidak teramati |
| 6 | Homepage | Deskripsi kartu Experience terakhir | Blur di screenshot, tidak dikutip | Tidak dibangun | Tidak — tidak teramati |
| 7 | Homepage | Jawaban FAQ | Blur di screenshot, tidak dikutip | Hanya pertanyaan yang dibangun; klik pertanyaan tidak membuka jawaban | Tidak — jawaban tidak teramati |
| 8 | Homepage | Angka "30+ projects" vs "93 projects" | Keduanya tercantum apa adanya | Keduanya dibangun apa adanya, tanpa diselaraskan | Tidak — kontradiksi dicatat dua arah di §11 spec |
| 9 | Homepage | Tautan nav "Writing" / "Speaking" | Tujuan tidak diamati | Tidak melakukan apa-apa saat diklik | Tidak — tujuan tidak teramati |
| 10 | Projects | Carousel proyek unggulan | Kartu besar biru pucat, biru-ungu sedang, biru terang, hitam; panah sebelumnya/berikutnya | Sama; panah menggeser kartu; logo kecil proyek diganti placeholder "[GAMBAR]" | Tidak — warna didekati nama warna CSS; logo tidak termuat di screenshot |
| 11 | Projects | Teks terpotong | "2026 · Open" dan "The shadc" terpotong di tepi kanan | Ditampilkan verbatim apa adanya, tanpa dilengkapi | Tidak |
| 12 | Projects | Email + tombol "Verifying…" | Kolom "Email address" + tombol nonaktif "Verifying…" | Dibangun nonaktif (disabled), tanpa fungsi kirim | Tidak |
| 13 | Semua | Cookie / pop-up / chat | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto langit dan foto orang: tidak ada foto asli yang tersedia; langit diganti gradien CSS empat lapis, bulan sabit di atas footer dibuat sebagai bentuk CSS.
- Bintang berkelip: hanya "malam gelap berbintang" yang terverifikasi di observasi; kelip tidak dibuat di build (durasi 3.7s/5.3s dari inspeksi terminal tetap terminal-only).
- Teks blur (kartu "me&u", deskripsi Experience terakhir, jawaban FAQ): tidak dikutip dan tidak dibangun.
- Logo kecil proyek di kartu carousel: tidak termuat di screenshot; diganti placeholder "[GAMBAR]".
- Harga: tidak ada yang teramati; tidak ada harga di build.
