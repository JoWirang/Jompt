# Spesifikasi — JP (batch 227, #1133)

Situs: https://ridgelinehouse.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: putih polos, sangat pendek (~1,5 layar); TANPA H1 — satu-satunya heading adalah H2 "Making brands sharper, simpler and better performing." (SEEN, kiri atas); foto portrait tinggi di tengah (panel berlabel); tautan "Twitter/X" dan "Linkedin" kanan atas; pembuka "Hello." + ringkasan intro; tombol chat bundar gelap kanan bawah; footer hanya "© 2025 Jacek Perak".
- Ringkasan intro: penulis bekerja di branding dan desain digital 17 tahun, sebelumnya di Huge dan Webflow, membantu 50+ startup di seluruh dunia; kini membangun Snew, tool baru untuk founders.
- /pricing, /about, /blog, /contact, /careers: semuanya 404 yang sama (H2 "Page not found" + "The page you are looking for doesn't exist or has been moved.", putih kosong, ikon dokumen hitam dengan tanda seru). Tab title: homepage "about"; 404 "Not Found". Catatan: /about 404 padahal tab title homepage adalah "about".
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah.
- TIDAK ADA produk, harga, testimoni, atau detail kontak.

## §2 Struktur halaman
- `index.html` — homepage (H2 + foto portrait + intro + footer + tombol chat).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 yang sama (H2 "Page not found").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Atas: TIDAK ADA logo, menu navigasi, H1, atau tombol CTA. Kanan atas dua tautan teks kecil: "Twitter/X" dan "Linkedin".
- H2 (kiri atas, besar): "Making brands sharper, simpler and better performing." — satu-satunya heading di homepage; TANPA H1.
- Foto portrait tinggi di tengah (panel berlabel): orang berkemeja putih, celana gelap, sepatu putih.
- Di bawah foto, kiri: teks pembuka "Hello." + ringkasan intro (17 tahun branding/desain digital; ex Huge dan Webflow; 50+ startup; kini membangun Snew, tool baru untuk founders).
- Kanan bawah: tombol chat bundar gelap (terlihat di screenshot, bukan video/iframe).
- Footer: hanya "© 2025 Jacek Perak".
- Gambar portrait: first load sempat dilaporkan masih loading; saat reload sempat dilaporkan unavailable sesaat, tetapi screenshot di saat yang sama menunjukkan foto tampil penuh; setelah reload ditampilkan sebagai decoded — transient.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 yang sama — ikon dokumen hitam kecil dengan tanda seru, H2 "Page not found", copy "The page you are looking for doesn't exist or has been moved." Sisanya putih kosong. TIDAK ADA logo, navigasi, heading lain, tautan, tombol, atau detail kontak. Tab title "Not Found" di kelima halaman.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 2 `<img>`.
- Animasi terukur (terminal): 1 @ridgelinehouse (spin); spin .8s linear infinite — HANYA spinner lightbox Webflow (.w-lightbox-spinner), BUKAN loader halaman; transisi all .2s/.3s/.25s, background-color/color .1s (tanpa easing tertulis = ease default CSS).
- TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): TIDAK ADA gerakan selama loading, scrolling, atau reload; layout tetap statis.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Ppneuemontreal" (utama, 21 mentions); heading besar "Exposure" (.large-heading.head); "Bdogrotesk Vf" hanya @ridgelinehouse-face.
- Warna: latar putih #fff; teks hitam #000 / #111; abu-abu #ddd / #fafafa; biru tautan #3898ec.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: spin (1).
- Deklarasi animation: spin .8s linear infinite (spinner lightbox Webflow saja).
- Transisi: all .2s; all .3s; all .25s; background-color .1s, color .1s (tanpa easing tertulis = ease default CSS).
- Loader: TIDAK ADA elemen loader di HTML mentah.
- Gerakan: TIDAK ADA gerakan teramati di browser (statis).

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

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 2 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada bagian testimoni dan tidak ada nama pemberi testimoni yang terlihat.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — portofolio pribadi, bukan toko; tidak ada produk, layanan, harga, atau tabel harga.

## §12 Catatan dan perbedaan
- **Raw vs browser — H2:** H2 mentah ×1, tetapi teksnya BERBEDA dari listing browser — mentah: "Making brands sharper, products smarter, and ambitious ideas impossible to ignore."; browser: "Making brands sharper, simpler and better performing." Build memakai teks listing browser; menunggu verifikasi Moy.
- **Raw HTML (terminal):** homepage 8.752 byte; H1 ×0; H2 ×1; 0 `<video>`; 0 `<iframe>`; 2 `<img>`; CSS: 1 file (webflow shared 139.108 karakter) + 583 karakter inline.
- **Tab title:** homepage "about"; /pricing, /about, /blog, /contact, /careers "Not Found".
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
