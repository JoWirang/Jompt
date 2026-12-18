# Laporan Beda — Margin Works Collective (gabungan No. 1058)

Perbandingan antara situs asli (laporan inspeksi batch 172) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Atas halaman (§11) | Hampir seluruhnya gelap di load pertama dan di reload akhir | Dibangun apa adanya — layar gelap dengan hanya nama studio dan label "INFORMATION" / "ARCHIVE" yang terlihat + §11 | Tidak — sesuai observasi |
| 2 | Homepage | Layar-layar proyek / video (§11) | Video tidak bermain sebagai video di environment ini — tampil sebagai gambar diam (still image) | Setiap layar proyek dibangun sebagai gambar diam dengan label placeholder, bukan video yang diputar + §11 | Tidak — video tidak bermain di observasi |
| 3 | Homepage | Hover "INFORMATION" (§8A r1) | Tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r1 BELUM |
| 4 | Homepage | Hover "ARCHIVE" (§8A r2) | Tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r2 BELUM |
| 5 | Homepage | Layar proyek saat scroll (§8A r3) | Proyek berbeda mengisi layar saat halaman di-scroll; tidak ada perubahan satu elemen yang tertangkap | Dibangun sebagai layar-layar penuh statis vertikal, tanpa animasi scroll | Tidak — §8A r3 BELUM |
| 6 | Homepage | Atas homepage saat load/reload (§8A r4) | Load pertama layar gelap kosong; reload load kedua menampilkan proyek tengah halaman ("STUDIO I Guess on Nowness") bukan atas halaman | Dibangun statis mulai dari layar gelap atas; perbedaan antar load tidak direplika sebagai animasi | Tidak — §8A r4 BELUM |
| 7 | Homepage | Scroll naik (§11) | Scroll naik 10 halaman TIDAK kembali ke atas halaman | Dicatat di §11; tidak direplika sebagai perilaku khusus | Tidak — perilaku scroll observasi |
| 8 | Homepage | Footer | TIDAK ada footer konvensional; halaman berakhir di layar proyek | Tidak ada footer di build | Tidak — sesuai observasi |
| 9 | /information | Halaman kedua Information (§9) | "CREATIVE" / "PRODUCTION" / "STUDIO" + paragraf; paragraf "STUDIO" terpotong ("We champion original short-form content,") | Dibangun sebagai view kedua di file yang sama; paragraf "STUDIO" ditulis persis seperti tertangkap, tanpa dilengkapi + §11 | Tidak |
| 10 | Homepage | Warna dan tipografi | Halaman sangat gelap hampir hitam; huruf kapital kecil putih; latar proyek merah gelap, abu-abu, abu-abu ungu, ungu-pink | Dibangun dengan named colors saja (tanpa kode hex) dan generic sans-serif; nilai hex/font terukur hanya di section INSPEKSI TERMINAL prompt.md | Tidak — aturan build |

## Yang tidak bisa direplika (dan kenapa)

- Video proyek (§11): tidak bermain sebagai video di environment observasi — dibangun sebagai gambar diam dengan label placeholder.
- Animasi apa pun (§8A, 0/4, semua BELUM): tidak ada perubahan yang tertangkap antar screenshot dalam satu load — build statis, tanpa animasi; nilai durasi terminal tetap terminal-only dan tidak masuk §8A.
- Scroll naik 10 halaman tidak kembali ke atas (§11): perilaku observasi — dicatat, tidak direplika sebagai animasi.
- Paragraf "STUDIO" halaman Information (§11): terpotong di tepi screenshot — dibangun persis seperti tertangkap, tanpa dilengkapi.
- Tidak ada footer konvensional: halaman berakhir di layar proyek — tidak ada footer di build.
- Tidak ada teks cookie: tidak ada banner/strip/panel cookie yang terlihat — tidak ada yang dibangun.
