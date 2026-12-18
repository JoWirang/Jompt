# Laporan Beda — Replika vs Asli: Velora Plus (veloraplus.example)

Nomor gabungan 252 — Batch 11 DPS (Awwwards). Replika: `index.html` di folder ini.

| No. | Aspek | Situs asli (laporan observasi) | Replika (build) | Status |
| 1 | Banner hero | Banner "BLACK FRIDAY" besar bergaya gambar tangan merah dan hitam (crayon style) dengan bingkai merah | Placeholder berlabel "[Banner: BLACK FRIDAY — gambar tangan merah dan hitam]" di dalam bingkai merah; bukan gambar asli | Berbeda — placeholder |
| 2 | Foto produk | Foto produk di shop (10 produk) | Placeholder berlabel "[Foto produk]" di setiap kartu; bukan foto asli | Berbeda — placeholder |
| 3 | Preloader | Layar putih, logo "BLACK FRIDAY" merah di dalam corner brackets, progress bar tipis dan persentase menghitung naik ("84%" terlihat), lalu homepage muncul | Preloader JS: persentase menghitung 0→100 dengan bar, lalu overlay hilang | Sama secara perilaku |
| 4 | Globe | Globe berputar terus; nilai LAT/LON berubah pada setiap tampilan seiring globe berputar | Lingkaran dengan cincin meridian berputar (animasi CSS); readout LAT/LON digerakkan JS dari nilai teramati (19.0760° N / 72.8777° E) dan berubah perlahan seiring waktu | Sama secara perilaku; nilai LAT/LON bergerak via JS |
| 5 | Jam lokal | Berdetak tiap detik ("15:23:37" → "15:23:38" → "15:25:33"), zona GMT+3 (UTC+3) | Jam JS live memakai waktu nyata zona Asia/Baghdad (GMT+3), berdetak tiap detik; tidak ada nilai jam yang di-hardcode | Sama |
| 6 | Carousel event/shop | Slide aktif jelas, slide tetangga redup; tidak ada auto-slide yang teramati; perpindahan pada interaksi/scroll | Kedua slide event tampil (slide [01] redup, [02] jelas); shop menampilkan ke-10 produk dengan indikator "3 / 10"; tidak ada auto-slide | Sama (tanpa gerakan perpindahan, sesuai observasi) |
| 7 | Header saat scroll | Link nav tampil dalam grid multi-kolom menumpuk di atas konten saat scroll ke bawah, dan tetap dalam layout grid setelah scroll kembali ke atas; label "MENU" hilang; pemicu tidak jelas | Tidak direplika — perilaku ini kemungkinan artefak render; dicatat di §12 spesifikasi | Tidak direplika — pemicu tidak pasti |
| 8 | Slide About | Slide MUSIC (1 OF 3) / DESIGN (2 OF 3) / EXPERIENCE (3 OF 3); hanya teks musik yang tercatat | Slide 1 menampilkan teks musik verbatim; slide 2 dan 3 menampilkan catatan "[Konten slide ini tidak tercatat dalam laporan observasi]" | Sebagian — konten slide 2/3 tidak tercatat |
| 9 | Gambar About | Empat gambar masih loading pada tampilan pertama halaman About | Tidak ada gambar; tidak dibuat | Tidak dibuat |
| 10 | Warna | Latar putih, teks hitam, aksen merah, harga sale merah | Warna memakai nama warna CSS (white, black, red, lightgray, dimgray); tanpa kode hex karena tidak dipublikasikan | Sama secara deskriptif |
| 11 | Tipografi | Heading sans-serif tebal padat huruf kapital; tubuh mono; logo tulisan tangan | Keluarga generik (sans-serif / monospace / cursive untuk logo); tanpa nama font karena tidak dipublikasikan | Sama secara deskriptif |
| 12 | Kontradiksi | "EVENTS [2]" / "[0]" / "[10]" antar tampilan; "UNITe" (page data) vs "UNITE" (visual); "ORGANIZATION" vs "ORGANIZER" | Build memakai "EVENTS [2]" (homepage) dan "UNITE" (visual); semua varian dicatat di §12 spesifikasi | Dicatat, tidak didamaikan |
| 13 | Durasi animasi | Hanya jam lokal terukur: 1 detik per tick; sisanya "tidak tercatat" | §8A mencatat "1 detik per tick (teramati)" untuk jam; sisanya "tidak tercatat"; durasi animasi CSS di build (putaran globe, preloader) adalah placeholder implementasi | Sama |
| 14 | Corner brackets | Garis tipis corner-bracket di tepi viewport dan di sekitar footer | Bingkai empat sudut fixed (CSS border) di seluruh halaman | Sama |

## Yang tidak bisa direplika

- Gambar banner Black Friday dan foto produk asli (placeholder berlabel).
- Isi slide DESIGN dan EXPERIENCE halaman About (tidak tercatat dalam laporan).
- Gambar-gambar halaman About (masih loading saat observasi).
- Perilaku header grid multi-kolom saat scroll (pemicu tidak diketahui).
- Durasi animasi yang sebenarnya, kecuali tick jam 1 detik (build memakai durasi placeholder untuk putaran globe dan preloader).
