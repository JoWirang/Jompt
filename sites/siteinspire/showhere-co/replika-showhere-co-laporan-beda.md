# Laporan Beda — Ledgerly West (gabungan No. 1105)

Perbandingan antara situs asli (laporan inspeksi batch 181) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero (§8A r1) | Frame berubah saat diputar dalam satu load: interior kantor, lalu close-up pria; video loop 6,0 detik, 1920×1080, h264, 25 fps, autoplay muted loop | Area video looping 6 detik yang frame-nya berganti antara interior kantor ("DEAR NEIGH…") dan close-up pria; pembagian 3 detik/frame adalah stand-in + §11 | Tidak — §8A r1 Terverifikasi, FILL 6,0 detik |
| 2 | Homepage | Header atas (§8A r2) | Ikut scroll menjauh bersama halaman; tidak sticky | Header tidak fixed, ikut scroll bersama halaman + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "View a demo" (§8A r3) | Tidak ada perubahan yang terlihat | Hover mengubah warna tombol dengan transisi halus 150 ms (nilai terminal-only, tanpa klaim §8A) + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Learn more" (§8A r4) | Tidak ada perubahan yang terlihat | Hover mengubah warna tombol dengan transisi halus 150 ms (nilai terminal-only, tanpa klaim §8A) + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Seksi fitur [ 1 ]–[ 5 ] (§8A r5) | Muncul saat di-scroll ke viewport; tidak ada fade/slide bertahap yang tertangkap | Seksi ditampilkan statis tanpa animasi reveal + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Strip cookie (§8A r6) | Strip kecil putih tengah-bawah, tetap di posisi yang sama saat scroll; teks: "This website uses cookies to improve your experience, as documented in our privacy policy." + tombol hijau "Accept" | TIDAK dibangun; teks hanya dicatat di §12 spesifikasi/prompt | Tidak — banner cookie tidak pernah dibangun |
| 7 | Homepage | Teks terpotong oleh strip cookie | "Take control of spaces seamles…", "and follow-up fas…", "Agents & brokers" sebagian tertutup, akhir kutipan ketiga terpotong | Dikutip terpotong persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak — perilaku asli |
| 8 | /news | Halaman News | Daftar headline berita/press; reload akhir identik | Dibangun sebagai view kedua dengan headline yang sama + §11 | Tidak — dibangun sebagai view internal |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A r1, Terverifikasi): hanya total 6,0 detik yang terukur; pembagian waktu per frame di dalam loop adalah stand-in 3 detik/frame, dinyatakan di §11 spesifikasi, prompt, dan laporan-beda ini. Video dibangun sebagai area video looping 6 detik, bukan slideshow foto + §11.
- Seksi fitur (§8A r5, BELUM): tanpa fade/slide tertangkap — dibangun statis + §11.
- Header (§8A r2, BELUM): scroll-linked — dibangun header tidak fixed + §11.
- Hover tombol (§8A r3–r4, BELUM): tanpa perubahan terlihat di observasi — nilai terminal-only 150 ms dipakai di build sebagai transisi halus tanpa klaim §8A; §8A tetap "tidak tercatat" + §11.
- Strip cookie (§8A r6, BELUM): tidak pernah dibangun; teks hanya di §12 + §11.
- Foto/gambar asli (frame video, gambar White City Place, gambar Brent Cross Town, logo klien) — tidak tersedia sebagai aset; dibangun sebagai area/garis teks tanpa foto asli.
