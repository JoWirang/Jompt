# Laporan Beda — Studio Curriculum Plus (gabungan No. 515)

Perbandingan antara situs asli (laporan inspeksi batch 63) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load | Langsung render, tanpa loader/intro | Langsung tampil, tanpa animasi | Tidak — tidak ada animasi load |
| 2 | Homepage | Hero | "Talk to your books." / "Studio Curriculum Plus is a reader that listens. Read an article or a book, then talk it through, so the ideas stay with you." | Sama; baris kedua H1 "Keep what you learn." ikut dibangun (menurut HTML, lihat §11 spec) | Tidak |
| 3 | Homepage | Tangkapan layar produk | Reading view + voice bar | Placeholder berlabel [GAMBAR] | Tidak — aset asli tidak tersedia |
| 4 | Homepage | Demo suara | Pil "Listening… Tap again or press Esc to stop the recording", timer "0:04", transkripsi "[…]ree bets and we already spent one on the new queue" | Sama, statis; timer tidak berdetak | Tidak — §8A BELUM; tidak tercatat |
| 5 | Homepage | Badge | "#3 Project of the Week" / "Peerlist · November 2026" | Sama | Tidak |
| 6 | Homepage | Tab + kartu fitur | 7 tab, 7 kartu fitur | Sama, statis; klik tab tidak mengganti konten | Tidak — perilaku klik tidak dites |
| 7 | Homepage | FAQ | 5 pertanyaan, jawaban tidak dibuka | 5 pertanyaan saja | Tidak — jawaban tidak teramati |
| 8 | Homepage | Harga | "Free until December." / "Everything is free while we launch. Pricing after that is still to be decided, and you will hear from us before anything changes." | Sama, tanpa harga | Tidak |
| 9 | Homepage | Footer | "© 2026 Studio Curriculum Plus", "Changelog", "Docs", "Privacy", "Terms", "Support", "Built by Jamie" | Sama | Tidak |
| 10 | /changelog | Entri | 5 entri (16, 12, 11, 10, 7 November 2026); entri 16 Nov terpotong "...and the arti" | Sama; entri 16 Nov dikutip sampai "arti" | Tidak — teks terpotong tidak dilengkapi |
| 11 | Semua | Cookie modal | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Timer demo suara "0:04": dibangun statis, tidak berdetak; tidak ada interval timer yang terukur di sumber homepage.
- Jawaban FAQ: tidak dibuka saat observasi; hanya pertanyaan yang dibangun.
- Tangkapan layar produk: diganti placeholder berlabel [GAMBAR].
- Isi halaman "Docs": tidak dibuka saat observasi; tautan statis.
- Semua animasi §8A berstatus BELUM TERAMATI, jadi build tampil statis; satu-satunya durasi situs (0,15 detik, transisi generik) tetap terminal-only dan tidak masuk §8A.
