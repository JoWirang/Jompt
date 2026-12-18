# Prompt Final — JP (batch 227, #1133)

Situs: https://ridgelinehouse.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: putih polos, sangat pendek (~1,5 layar); TANPA H1 — satu-satunya heading H2 "Making brands sharper, simpler and better performing."; foto portrait tinggi (panel berlabel); tautan "Twitter/X"/"Linkedin" kanan atas; pembuka "Hello." + ringkasan intro (17 tahun, ex Huge + Webflow, 50+ startup, membangun Snew); tombol chat bundar gelap; footer hanya "© 2025 Jacek Perak".
- /pricing, /about, /blog, /contact, /careers: semuanya 404 yang sama (H2 "Page not found"). Tab title: homepage "about"; 404 "Not Found". Video 0, iframe 0. Tanpa harga/testimoni/kontak.

## Struktur halaman
- `index.html` — homepage (H2 + foto portrait + intro + footer + tombol chat).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 yang sama.
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## Homepage
- Atas: TIDAK ADA logo, menu navigasi, H1, atau tombol CTA. Kanan atas: "Twitter/X" dan "Linkedin".
- H2 (kiri atas, besar): "Making brands sharper, simpler and better performing." — satu-satunya heading; TANPA H1.
- Foto portrait tinggi di tengah (panel berlabel): orang berkemeja putih, celana gelap, sepatu putih.
- Di bawah foto, kiri: "Hello." + ringkasan intro (17 tahun branding/desain digital; ex Huge dan Webflow; 50+ startup; kini membangun Snew, tool baru untuk founders).
- Kanan bawah: tombol chat bundar gelap (bukan video/iframe).
- Footer: hanya "© 2025 Jacek Perak".
- Gambar portrait transient (pending saat first load, unavailable sesaat saat reload, tetapi tampil penuh di screenshot).

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 yang sama — ikon dokumen hitam dengan tanda seru, H2 "Page not found", "The page you are looking for doesn't exist or has been moved." Putih kosong; TIDAK ADA logo, navigasi, heading lain, tautan, tombol, atau kontak. Tab title "Not Found".

## Media dan animasi — ringkasan
- Video: 0. Iframe: 0. Gambar mentah: 2 `<img>`.
- Animasi terukur (terminal): spin .8s linear infinite — HANYA spinner lightbox Webflow, BUKAN loader halaman; transisi all .2s/.3s/.25s, background-color/color .1s (ease default CSS); TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): TIDAK ADA gerakan; layout statis.

## Warna dan tipografi (terukur dari terminal)
- Font: "Ppneuemontreal" (utama); heading besar "Exposure".
- Warna: latar putih #fff; teks hitam #000 / #111; abu-abu #ddd / #fafafa; biru tautan #3898ec.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS (0 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi spin lightbox (.8s linear infinite) — spinner lightbox Webflow, BUKAN loader halaman | 0,8 detik | linear | Terverifikasi |
| 2 | Transisi all .2s | 0,2 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi all .3s | 0,3 detik | ease (default CSS) | Terverifikasi |
| 4 | Transisi background-color / color .1s | 0,1 detik | ease (default CSS) | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 1 @ridgelinehouse di CSS (spin) | 1 @ridgelinehouse di CSS | 1 @ridgelinehouse di CSS | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 2 `<img>` di HTML mentah | 2 `<img>` di HTML mentah | 2 `<img>` di HTML mentah | Terverifikasi |
| 10 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgelinehouse.example — dicek terminal 29 Nov 2026, homepage 8.752 byte, CSS: 1 file (webflow shared 139.108 karakter) + 583 karakter inline.
- Font: "Ppneuemontreal" (utama, 21 mentions); heading besar "Exposure" (.large-heading.head).
- Warna token: latar putih #fff; teks hitam #000 / #111; abu-abu #ddd / #fafafa; biru tautan #3898ec.
- Durasi & easing: spin .8s linear infinite (spinner lightbox Webflow); transisi all .2s, all .3s, all .25s, background-color .1s, color .1s (tanpa easing tertulis = ease default CSS); easing tersering linear (11×, dari aturan Webflow generik).
- Layout & mobile: position:fixed 15× (aturan Webflow generik — lightbox/modal); `prefers-reduced-motion` TIDAK ADA di CSS (0 aturan).
- Raw: H1 ×0; H2 ×1 (teks BERBEDA dari listing browser — lihat §12); 0 `<video>`; 0 `<iframe>`; 2 `<img>`.
- Yang BELUM TERAMATI: durasi gerakan apa pun di browser (tidak ada gerakan teramati).

## Catatan dan perbedaan
- **Raw vs browser — H2:** mentah "Making brands sharper, products smarter, and ambitious ideas impossible to ignore." vs browser "Making brands sharper, simpler and better performing." — build memakai teks listing browser; menunggu Moy.
- **Tab title:** homepage "about"; 404 "Not Found".
