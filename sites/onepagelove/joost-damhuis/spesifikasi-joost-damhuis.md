# Spesifikasi — Harbor Craft 60 (batch 225, #1122)

Situs: https://harborcraft60.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: SATU viewport, latar hitam seperti kanvas alat desain, penggaris di tepi atas dan kiri. Tengah atas teks kecil "junior visual designer at" + logo dan kata "framer". Tengah halaman nama besar putih "Harbor Craft 60" di dalam kotak seleksi biru berlabel "Frame" dengan pegangan di sudut-sudutnya. Tidak ada logo terpisah, menu navigasi, tombol, atau menu lain. Bawah tengah tiga tautan: "linkedin", "email", "x (twitter)".
- SATU-SATUNYA heading: H1 "Harbor Craft 60, junior visual designer at Framer" (SEEN). Tidak ada H2 atau heading lain.
- TIDAK ADA produk, harga, testimoni, detail kontak, atau footer. "email" hanya label tautan — tanpa alamat yang terlihat di browser.
- Huruf "Harbor Craft 60" terus berubah bentuk (morphing) — durasi tidak diketahui.
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 Framer identik (latar putih, logo Framer di tengah, H1 "Page not found", "This page doesn’t exist or has moved.", "Back to home"), tab title "Page Not Found | Framer".
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 0.

## §2 Struktur halaman
- `index.html` — homepage satu viewport (kanvas hitam + penggaris + kotak "Frame" + tautan bawah).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Framer (logo + H1 "Page not found" + copy + "Back to home").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Latar hitam menyerupai kanvas alat desain; penggaris di tepi atas dan kiri (panel berlabel).
- Tengah atas: teks kecil "junior visual designer at" + logo dan kata "framer".
- H1 "Harbor Craft 60, junior visual designer at Framer" — nama besar putih "Harbor Craft 60" di dalam kotak seleksi biru berlabel "Frame" dengan pegangan di sudut-sudutnya (dibangun sebagai H1 dengan span nama besar + span teks kecil).
- Bawah tengah: tautan "linkedin", "email", "x (twitter)". Tidak ada logo terpisah, menu navigasi, tombol, atau menu lain.
- TIDAK ADA produk, paket, harga, statistik, testimoni, atau detail kontak. TIDAK ADA footer terpisah; tautan bawah adalah satu-satunya konten bawah halaman.
- Huruf "Harbor Craft 60" morphing/distorsi — setiap tangkapan layar menunjukkan bentuk huruf yang berbeda (mis. huruf A dan M tampak melengkung/bergeser); durasi tidak diketahui — dibangun statis + panel catatan.
- Saat first load, tangkapan layar awal tampak hampir seluruhnya hitam sebelum teks muncul. Setelah reload, halaman sempat tampak hampir kosong/hitam dengan label "2 × 1" dan penanda silang (crosshair) di tengah, lalu nama dan tautan yang sama muncul kembali dengan huruf dalam fase morphing yang berbeda.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 Framer identik — latar putih, logo Framer di tengah (panel berlabel), H1 "Page not found", copy "This page doesn’t exist or has moved.", tautan "Back to home". Tidak ada heading, copy, produk, harga, atau konten lain di bagian atas. Tab title "Page Not Found | Framer" di kelima halaman.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 0 `<img>`.
- Animasi terukur (terminal): TIDAK ADA @harborcraft60 di CSS; TIDAK ADA deklarasi animation di CSS; transisi color 0,15 detik ease (1 aturan); TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): huruf "Harbor Craft 60" morphing — durasi tidak diketahui; layar awal hampir hitam sebelum teks muncul (durasi tidak tercatat).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Switzer", "Inter" (Framer).
- Warna: latar #000; kotak seleksi biru Framer (#0091ff dipakai di build — token biru Framer).
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: TIDAK ADA di CSS.
- Deklarasi animation: TIDAK ADA di CSS (morphing huruf JS-driven Framer, durasi tidak tercatat).
- Transisi: color 0,15 detik ease.
- Loader: TIDAK ADA di HTML mentah.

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

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 0 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada nama dan tidak ada teks kutipan.

## §11 Harga
- TIDAK ADA harga di situs ini.

## §12 Catatan dan perbedaan
- **Raw — email:** tautan "email" di HTML mentah mengarah ke mailto:hello@harborcraft60.example; tautan "linkedin" ke linkedin.com/in/joostdamhuis dan "x (twitter)" ke x.com/joostdamh. Di browser, alamat email TIDAK terlihat (hanya label tautan). Build memakai label tautan sesuai browser; alamat tujuan dicatat di sini, menunggu verifikasi Moy.
- **Raw HTML (terminal):** homepage 101.322 byte; H1 ×1 ("Harbor Craft 60, junior visual designer at Framer" — sama dengan browser); H2 ×0; H3 ×0; 0 `<video>`; 0 `<iframe>`; 0 `<img>`; CSS: TIDAK ADA file CSS eksternal, 6 blok `<style>` inline (56.948 karakter); TIDAK ADA elemen loader.
- **Tab title:** homepage "Harbor Craft 60"; /pricing, /about, /blog, /contact, /careers "Page Not Found | Framer".
- **§8A counts:** V=10, B=0, X=0. Filled: 12/20.
