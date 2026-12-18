# Laporan Beda — Atelier Nord Works (gabungan No. 1021)

Perbandingan antara situs asli (laporan inspeksi batch 165) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Intro kata angka (§8A r1) | Frame awal load 1 sempat menunjukkan kata-kata angka tersebar ("Seven"–"Fourteen"), lalu menetap ke layout kolom warna | Dibangun sebagai state menetap (kolom warna + daftar layanan) + §11 | Tidak — §8A r1 BELUM |
| 2 | Homepage | Perubahan proyek saat scroll (§8A r2) | Tiap langkah scroll menyorot proyek berikutnya, blok warna melebar | Dibangun sebagai daftar 9 proyek berurutan yang terlihat penuh saat scroll halaman (state akhir, tanpa pelebaran animasi) + §11 | Tidak — §8A r2 BELUM (scroll-driven) |
| 3 | Homepage | Header (§8A r3) | Header tetap terlihat di atas saat scroll | Dibangun fixed di atas + §11 | Tidak — §8A r3 BELUM (sticky/fixed) |
| 4 | Homepage | Hover About/Contact (§8A r4) | Tidak ada gerak terlihat; setelah hover Contact, label Contact tampak diawali "in" kecil | Dibangun tanpa efek hover | Tidak — §8A r4 BELUM (hover tanpa gerak) |
| 5 | /about | Layar hitam ikon (§8A r5) | Layar hitam dengan ikon-ikon kecil abu-abu, susunan sama di dua pengamatan, header tidak terlihat | Dibangun sebagai bagian bawah view About: layar hitam dengan ikon-ikon kecil abu-abu + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Thumbnail proyek | Semua thumbnail berupa blok warna datar, tanpa foto | Dibangun apa adanya sebagai blok warna datar (9 warna pertama berurutan) + §11 | Tidak |
| 7 | Homepage | Warna blok ke-10 | Observasi mencatat 10 warna blok (termasuk lilac) untuk 9 judul proyek yang tertangkap | Warna ke-10 (lilac) tidak punya judul proyek yang tertangkap, tidak dibangun sebagai blok proyek terpisah + §11 | Tidak — tidak ada judul ke-10 yang teramati |
| 8 | Homepage | Footer | Tidak tercapai meski scroll melewati sembilan proyek; tidak ada teks footer teramati | Tidak dibangun (tidak ada footer di build) + §11 | Tidak — tidak teramati |
| 9 | Homepage | Tagline OPEN Field Festival | "Blurring boundary" terpotong di tepi kanan screenshot | Dibangun persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 10 | /about | Halaman kedua About | Kalimat bertumpuk di atas persegi putih kecil + gambar garis hitam kecil (ransel, mug, es loli, figur berlari) + "Menu" kanan atas + "A Creative Agency" kanan bawah | Dibangun sebagai view kedua di file yang sama + §11 | Tidak |
| 11 | Homepage | Logo mark | Mark hitam tebal di kiri atas; teksnya tidak tertangkap verbatim | Dibangun sebagai mark kotak hitam tebal tanpa teks + §11 | Tidak — teks logo tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Intro kata angka (§8A r1, BELUM): hanya dua status statis tertangkap — dibangun state menetap + §11.
- Perubahan proyek saat scroll (§8A r2, BELUM): scroll-driven — dibangun daftar penuh tanpa animasi pelebaran + §11.
- Header sticky (§8A r3, BELUM): dibangun fixed di atas, tanpa durasi gerak.
- Hover About/Contact (§8A r4, BELUM): tanpa gerak — dibangun tanpa efek hover.
- Layar hitam About (§8A r5, BELUM): tidak ada perubahan — dibangun statis.
- Thumbnail proyek: blok warna datar tanpa foto — dibangun apa adanya.
- Warna blok ke-10 (lilac): tidak ada judul proyek ke-10 yang tertangkap — tidak dibangun sebagai blok terpisah + §11.
- Footer homepage: tidak tercapai, tidak ada teks teramati — tidak dibangun.
- Tidak ada stand-in berangka di build ini; §8A tetap "tidak tercatat" di semua baris.
- Tidak ada cookie banner, strip, atau modal di situs ini.
