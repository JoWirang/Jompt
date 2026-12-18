# Spesifikasi — Kestrel Works 557 (batch 221, #1101)

Situs: https://kestrelworks557.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: kolase foto full-viewport (14 foto terlihat: red berries, drummer, trees seen from below, waterfall, couple at a table, newt, singer on stage, lakeside hut, black bull, street food cart, breakfast plate, beach, palm trees at sunset, dog), masing-masing dengan strip EXIF di bawahnya; kartu putih di tengah (wordmark "Kestrel Works 557" — gambar, BUKAN heading; "What's this?" terbuka; badge "Download on the App Store"; "Specs" tertutup; baris "v1.0", "Support", "Privacy", "© Ty Finck"; harga "Get Kestrel Works 557 for $1.99"); strip fitur horizontal (H2 "FILTER" SEEN; "SELECT", "TOGGLE", "COLOR", "LAYOUT" listing-only); bagian akhir ASCII-art + H1 "LET'S GO TO THE APP STORE" (SEEN, juga link). TANPA footer konvensional.
- Layar awal hitam dengan "Kestrel Works 557" di tengah (huruf tumpang-tindih/terdistorsi) sebelum kolase muncul — intro, BUKAN kegagalan blank.
- /pricing, /about, /blog, /contact, /careers: semuanya 404 Netlify (H1 "Page not found"), tanpa branding Kestrel Works 557, tanpa navigasi/footer.
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (kolase + kartu tengah + strip fitur + ASCII final).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Netlify identik (H1 "Page not found").
- `style.css`, `script.js` — gaya + keluarnya preloader (0.7s, nilai terukur).

## §3 Homepage
- Kolase: 14 panel foto berlabel (red berries, drummer, trees seen from below, waterfall, couple at a table, newt, singer on stage, lakeside hut, black bull, street food cart, breakfast plate, beach, palm trees at sunset, dog); tiap panel berstrip EXIF (shutter speed, aperture, focal length, ISO, date, time, camera make).
- Kartu tengah (putih, rounded): wordmark "Kestrel Works 557" (teks biasa, BUKAN heading); "What's this?" (terbuka) + ringkasan (aplikasi iPhone yang menambahkan strip EXIF di samping foto; filter berdasarkan detail pengambilan, ubah tampilan data, ubah warna, lalu simpan dan bagikan); badge "Download on the App Store"; "Get Kestrel Works 557 for $1.99"; "Specs" (tertutup) + isi listing-only (teks biasa + catatan): "The maximum exif data available to show is:" + "shutter speed, aperture, focal length, ISO, latitude + longitude, altitude, date, time, camera manufacturer, camera model, lens manufacturer, lens model"; baris "v1.0", "Support", "Privacy", "© Ty Finck".
- Strip fitur (mockup HP bergerak ke kiri saat scroll): nav "Filter", "Select", "Toggle", "Color", "Layout" (listing-only, teks biasa); H2 "FILTER" (SEEN) + ringkasan (impor gambar atau ambil di aplikasi, filter berdasarkan data EXIF — misalnya f-stop atau tanggal); "SELECT" (listing-only, teks biasa + catatan) + ringkasan (batch-edit hingga enam gambar sekaligus); "TOGGLE" (listing-only, teks biasa + catatan) + ringkasan (pilih item EXIF yang ditampilkan/disembunyikan); "COLOR" (listing-only, teks biasa + catatan) + ringkasan (puluhan warna latar/teks EXIF atau latar transparan); "LAYOUT" (listing-only, teks biasa + catatan) + ringkasan (posisi data EXIF: kiri, bawah, atau kanan).
- Bagian akhir: panel ASCII-art (karakter "M" berulang abu-abu di hitam, siluet foto: orang duduk di tengah, bentuk hewan kanan bawah) + H1 "LET'S GO TO THE APP STORE" (SEEN, juga link ke App Store).
- Preloader: layar hitam pertama dengan "Kestrel Works 557" (intro, bukan blank) — dibangun sebagai overlay preloader yang keluar dengan transform 0.7s (nilai terukur).

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 Netlify identik — H1 "Page not found"; "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site."; "If this is your site, and you weren’t expecting a 404 for this path, please visit Netlify’s" + link ""page not found" support guide" + "for troubleshooting tips."; TANPA branding Kestrel Works 557, navigasi, atau footer.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 8 `<img>` (favicon + gambar kolase — listing browser 21 gambar kolase; 14 terlihat di screenshot).
- Animasi terukur (terminal): preLogoIn 0.55s cubic-bezier(0.33, 1, 0.68, 1) delay 0.08s; preFadeIn 0.3s ease delay 0.4s; preloader exit transform 0.7s cubic-bezier(0.76, 0, 0.24, 1); entrance opacity/transform 0.65s ease / cubic-bezier(0.33, 1, 0.68, 1) delay 0.3s; carousel stop-cta all 0.6s linear delay 0.3s; card box-shadow 0.5s linear; feature image opacity/transform 0.45s ease; ASCII opacity 0.6s ease; width 0.38s cubic-bezier(0.4, 0, 0.2, 1); grid-template-rows 0.28s ease; all 200ms ease-in-out; transform/opacity 0.22s ease. Keyframes (2): preFadeIn, preLogoIn.
- Gerakan teramati di browser tanpa durasi terukur: strip fitur horizontal bergerak mengikuti scroll (mockup HP bergerak ke kiri); ASCII-art mengisi viewport saat scroll.
- Diskrepansi image-check browser (0 decoded / 22 unavailable padahal kolase terlihat) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Anybody" (sans); "Wintyr VF" (monospace, wordmark + preloader).
- Warna: latar gelap #111; kartu putih; strip EXIF hitam.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes (2): preFadeIn (0.3s ease, delay 0.4s), preLogoIn (0.55s cubic-bezier(0.33, 1, 0.68, 1), delay 0.08s).
- Transisi: entrance opacity/transform 0.65s (delay 0.3s); preloader exit transform 0.7s cubic-bezier(0.76, 0, 0.24, 1); carousel stop-cta 0.6s linear (delay 0.3s); card box-shadow 0.5s linear; feature image 0.45s ease; ASCII 0.6s ease; width 0.38s cubic-bezier(0.4, 0, 0.2, 1); grid-template-rows 0.28s ease; all 200ms ease-in-out; transform/opacity 0.22s ease.
- Preloader: `<div id="preloader">` position:fixed inset:0 z-index:9999, background #111, logo 13px.
- Pilihan replika (dicatat, bukan nilai situs): preloader keluar setelah 900ms di script.js (waktu tunggu replika, bukan nilai situs); tidak ada durasi karangan lain.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Preloader preLogoIn | 0,55 detik | cubic-bezier(0.33, 1, 0.68, 1) | Terverifikasi |
| 2 | Preloader preFadeIn | 0,3 detik | ease | Terverifikasi |
| 3 | Preloader exit (transform) | 0,7 detik | cubic-bezier(0.76, 0, 0.24, 1) | Terverifikasi |
| 4 | Entrance transition (opacity/transform) | 0,65 detik | ease | Terverifikasi |
| 5 | Strip fitur horizontal (scroll-driven) | scroll-driven (durasi mengikuti scroll) | tidak tercatat | Terverifikasi |
| 6 | Carousel stop-cta | 0,6 detik | linear | Terverifikasi |
| 7 | Card box-shadow | 0,5 detik | linear | Terverifikasi |
| 8 | Feature image fade | 0,45 detik | ease | Terverifikasi |
| 9 | ASCII-art fade | 0,6 detik | ease | Terverifikasi |
| 10 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 19/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 8 `<img>`.

## §10 Testimoni
- Tidak ada testimoni. Tidak ada nama testimoni.

## §11 Harga
- "Get Kestrel Works 557 for $1.99" (harga aplikasi, satu-satunya harga). Bukan produk e-commerce.

## §12 Catatan dan perbedaan
- **Raw H1 berbeda dari browser:** H1 mentah "Let's go to the app store" (sentence case) vs H1 SEEN "LET'S GO TO THE APP STORE" (ALL-CAPS) — build mengikuti browser (ALL-CAPS). Menunggu verifikasi Moy.
- **Raw H2 sama dengan browser:** 5 H2 mentah (FILTER, SELECT, TOGGLE, COLOR, LAYOUT) — SELECT/TOGGLE/COLOR/LAYOUT listing-only di browser, dibangun sebagai teks biasa + catatan.
- **Diskrepansi image-check:** 0 decoded / 22 unavailable pada beberapa observasi padahal kolase terlihat — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1; H2 ×5; 0 tag `<video>`; 0 `<iframe>`; 8 `<img>`; CSS eksternal 1 file (13.144 karakter); homepage 64.214 byte.
- **Tab title:** homepage "Kestrel Works 557 — exif data is beautiful"; 5 sub-halaman "Page not found".
- **§8A counts:** V=10, B=0, X=0. Filled: 19/20.
