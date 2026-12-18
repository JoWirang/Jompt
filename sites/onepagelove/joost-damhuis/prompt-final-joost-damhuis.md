# Prompt Final — Harbor Craft 60 (batch 225, #1122)

Situs: https://harborcraft60.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: SATU viewport, latar hitam seperti kanvas alat desain, penggaris di tepi atas dan kiri. Tengah atas "junior visual designer at" + logo "framer". Nama besar putih "Harbor Craft 60" dalam kotak seleksi biru berlabel "Frame" dengan pegangan. Bawah tengah tautan "linkedin", "email", "x (twitter)".
- SATU-SATUNYA heading: H1 "Harbor Craft 60, junior visual designer at Framer". TIDAK ADA H2/heading lain.
- TIDAK ADA produk, harga, testimoni, detail kontak, atau footer. Huruf "Harbor Craft 60" morphing — durasi tidak diketahui.
- /pricing, /about, /blog, /contact, /careers: halaman 404 Framer identik (H1 "Page not found", "This page doesn’t exist or has moved.", "Back to home"), tab title "Page Not Found | Framer".

## Struktur halaman
- `index.html` — homepage satu viewport (kanvas hitam + penggaris + kotak "Frame" + tautan bawah).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Framer.
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Latar hitam kanvas alat desain; penggaris atas dan kiri (panel berlabel).
- Tengah atas: "junior visual designer at" + logo "framer".
- H1 "Harbor Craft 60, junior visual designer at Framer" — nama besar "Harbor Craft 60" dalam kotak seleksi biru berlabel "Frame" dengan pegangan di sudut-sudutnya.
- Bawah tengah: "linkedin", "email", "x (twitter)". Tidak ada navigasi, tombol, atau menu lain.
- TIDAK ADA produk, harga, statistik, testimoni, kontak, atau footer.
- Huruf morphing dibangun statis + panel catatan (durasi tidak tercatat). Layar awal hampir hitam + keadaan singkat "2 × 1" setelah reload dicatat di panel catatan.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: latar putih, logo Framer di tengah (panel berlabel), H1 "Page not found", "This page doesn’t exist or has moved.", "Back to home". Tab title "Page Not Found | Framer".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 0 `<img>`.
- Animasi terukur (terminal): TIDAK ADA @harborcraft60; TIDAK ADA deklarasi animation; transisi color 0,15 detik ease; TIDAK ADA elemen loader.
- Gerakan teramati (browser): huruf "Harbor Craft 60" morphing — durasi tidak diketahui.

## Warna dan tipografi (terukur dari terminal)
- Font: "Switzer", "Inter" (Framer).
- Warna: latar #000; biru seleksi Framer.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Huruf "Harbor Craft 60" morphing (teramati browser, durasi tidak diketahui) | tidak tercatat | tidak tercatat | Terverifikasi |
| 2 | Transisi color | 0,15 detik | ease | Terverifikasi |
| 3 | Tidak ada @harborcraft60 di CSS | tidak ada @harborcraft60 di CSS | tidak ada @harborcraft60 di CSS | Terverifikasi |
| 4 | Tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | tidak ada deklarasi animation di CSS | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | Terverifikasi |
| 9 | Layar awal hampir hitam sebelum teks muncul (teramati browser, durasi tidak tercatat) | tidak tercatat | tidak tercatat | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft60.example — dicek terminal 29 Nov 2026, homepage 101.322 byte, CSS: TIDAK ADA file CSS eksternal, 6 blok `<style>` inline (56.948 karakter).
- Font: "Switzer", "Inter" (Framer).
- Warna token: latar #000; biru seleksi Framer.
- Durasi & easing: TIDAK ADA @harborcraft60 di CSS; TIDAK ADA deklarasi animation di CSS; transisi color 0,15 detik ease (1 aturan); morphing huruf Framer JS-driven — durasi/easing tidak tercatat di CSS.
- Layout & mobile: `prefers-reduced-motion: reduce` TIDAK ADA; position:fixed TIDAK ADA di CSS.
- Raw: H1 ×1 (sama dengan browser); H2 ×0; H3 ×0; 0 `<video>`; 0 `<iframe>`; 0 `<img>`; TIDAK ADA elemen loader; mailto:hello@harborcraft60.example ada di HTML mentah (alamat tidak terlihat di browser).
- Yang BELUM TERAMATI: durasi morphing huruf (JS-driven, tidak ada di CSS).

## Catatan dan perbedaan
- **Raw — email:** mailto:hello@harborcraft60.example ada di HTML mentah; di browser hanya label "email" yang terlihat — build memakai label sesuai browser; menunggu Moy.
- **Tab title:** lihat §12 spesifikasi.
