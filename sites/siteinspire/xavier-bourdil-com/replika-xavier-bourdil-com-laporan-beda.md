# Laporan Beda — Sora Takahashi Systems (gabungan No. 1110)

Perbandingan antara situs asli (laporan inspeksi batch 182) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load (§8A r1) | Tidak ada perubahan antar load (i58 = i59) | Homepage langsung tampil settle, tanpa animasi load + §11 | Tidak — §8A r1 BELUM (no change) |
| 2 | Homepage | Scroll (§8A r2) | Halaman tidak scroll sama sekali; satu viewport tetap | Homepage viewport 100vh tanpa scroll + §11 | Tidak — §8A r2 BELUM (fixed viewport) |
| 3 | Homepage | Hover foto tengah (§8A r3) | Tidak ada perubahan saat hover foto petinju | Foto tanpa perubahan saat hover + §11 | Tidak — §8A r3 BELUM (no change) |
| 4 | Homepage | Hover panah Next (§8A r4) | Tidak ada perubahan saat hover panah | Panah tanpa perubahan saat hover + §11 | Tidak — §8A r4 BELUM (no change) |
| 5 | /about | Klik "ABOUT" (§8A r5) | Halaman berubah ke halaman About; navigasi, bukan animasi | Berpindah ke view About tanpa slide/fade + §11 | Tidak — §8A r5 BELUM (navigasi) |
| 6 | /about | Teks Inggris | Kehilangan spasi persis seperti terlihat: "KNOWINGWHAT", "CHILD.TODAY" | Dibangun persis seperti tertangkap, tanpa diperbaiki + §11 | Tidak — verbatim sic |
| 7 | Homepage | Navigasi SELECTIONS, SHOP | Terlihat di header; halamannya tidak pernah dibuka saat observasi | Ditampilkan sebagai teks non-klik (data-dead), didokumentasikan di §11 | Tidak — tidak teramati |
| 8 | Homepage | Panah Previous/Next | Terlihat di tepi kiri/kanan; kliknya tidak pernah diuji (hanya hover) | Panah sebagai elemen visual tanpa fungsi klik + §11 | Tidak — tidak teruji |
| 9 | Homepage | Foto-foto hitam-putih | Tiga foto hitam-putih (tengah: petinju) | Placeholder foto hitam-putih berlabel, tanpa aset eksternal | Tidak — tanpa aset eksternal |
| 10 | Homepage | Cookie | Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Animasi apa pun: tidak ada yang terverifikasi di situs ini — semua baris §8A BELUM; build menampilkan semua elemen sebagai state akhir/statis + §11.
- Hover foto tengah (§8A r3, BELUM): CSS terminal menyatakan kandidat dim-down ke opacity 0,4 dalam 0,3 detik, tetapi observasi browser mencatat no change — kontradiksi, tidak dipetakan sebagai fill; build menampilkan foto tanpa perubahan saat hover, mengikuti bukti browser + §11.
- Isi halaman SELECTIONS dan SHOP: tidak pernah dibuka saat observasi — tidak dibangun, hanya didokumentasikan di §11.
- Fungsi klik panah Previous/Next: tidak pernah diuji — tidak dibangun, panah hanya elemen visual + §11.
- Foto-foto asli: tidak ada aset eksternal — dibangun sebagai placeholder foto hitam-putih berlabel.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada banner cookie di situs ini.
