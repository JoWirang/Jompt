# Spesifikasi — Meridian Studio Press (batch 228, #1136)

Situs: https://meridianstudiopress.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: satu viewport putih; header "Meridian Studio Press" kiri + nav "Home", "About", "Work", "Archive", "Contact" kanan; pita 10 garis gradien vertikal (pink, ungu, biru, cyan, hijau, oranye, merah); TANPA H1, TANPA sub-copy, TANPA tombol.
- Listing homepage: 0 heading (0 SEEN, 0 listing-only). Satu-satunya teks: logo, 5 tautan nav, "(EM)", "(IG)", "© 2026 Meridian Studio Press".
- Scroll: 4 kali PageDown tidak menggerakkan halaman — homepage muat satu viewport, header dan footer terlihat bersamaan. Reload: tidak ada varian.
- /about REAL (top only): tanpa heading di listing; 2 paragraf di samping foto portrait kanan (1 gambar HTML terdekod); header/nav/footer standar. /contact REAL: H2 "Contact" + copy "For inquiries, collaborations, talks, or questions, please contact" + tautan hello@keyframes.example + tautan Instagram/Twitter/Bluesky/CV + artwork cincin gradien konsentris kanan.
- /pricing, /blog, /careers: 404 yang sama (H6 "(404)", "Error", "Not Found" + "Whoops! The page you're looking for doesn't exist..." + tautan "Back to home →" + gambar 6 panel gradien; TANPA header/nav/footer). Tab title: homepage "Meridian Studio Press"; 404 "Null! — Meridian Studio Press"; /about "About — Meridian Studio Press"; /contact "Contact — Meridian Studio Press".
- Redirect: trailing slash ditambahkan di /about dan /contact.
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah.
- TIDAK ADA harga, produk, testimoni, atau detail kontak (email/telepon/alamat) di homepage.

## §2 Struktur halaman
- `index.html` — homepage (header + pita 10 garis gradien + footer; tanpa heading).
- `about.html` — REAL top (2 paragraf ringkasan + foto portrait panel).
- `contact.html` — REAL top (H2 "Contact" + email + tautan + artwork cincin gradien).
- `pricing.html`, `blog.html`, `careers.html` — 404 yang sama (H6 "(404)"/"Error"/"Not Found").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Header (putih polos): logo/tautan "Meridian Studio Press" kiri; nav kanan "Home", "About", "Work", "Archive", "Contact".
- Main: pita lebar penuh 10 garis gradien vertikal (pink, ungu, biru, cyan, hijau, oranye, merah) di latar putih (panel berlabel).
- Footer: "(EM)" dan "(IG)" kiri; "© 2026 Meridian Studio Press" kanan. TIDAK ADA email, telepon, atau alamat.
- TIDAK ADA heading, copy paragraf, produk, harga, testimoni, atau tombol di homepage.
- Gambar: 0 decoded, 0 pending, 0 unavailable di homepage.

## §4 Sub-halaman
- /pricing, /blog, /careers: 404 — H6 "(404)", "Error", "Not Found" + "Whoops! The page you're looking for doesn't exist..." + tautan "Back to home →" + gambar 6 panel gradien pink/hijau/ungu/cyan di tengah; TANPA header, navigasi, atau footer. Tab title "Null! — Meridian Studio Press" di ketiganya.
- /about: REAL (top only) — tanpa heading di listing; 2 paragraf (ringkasan: seniman Sorenza bekerja dengan kode membuat animasi yang merangsang persepsi, mengeksplorasi geometri, cahaya, dan gerakan; karya mencakup media digital dan instalasi skala besar di Amerika, Eropa, dan Asia, sering berkolaborasi dengan seniman, brand, dan institusi budaya; berbasis di Valmarin, Sorenza) di samping foto portrait kanan (1 gambar HTML terdekod); header/nav/footer standar. Redirect: trailing slash (/about/). Tab title "About — Meridian Studio Press".
- /contact: REAL (top only) — H2 "Contact"; copy "For inquiries, collaborations, talks, or questions, please contact" + tautan hello@keyframes.example; tautan "Instagram", "Twitter", "Bluesky", "CV"; artwork persegi besar cincin gradien konsentris (biru, oranye/merah, pink pucat, tengah biru) di kanan. Redirect: trailing slash (/contact/). Tab title "Contact — Meridian Studio Press".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 0 `<img>`.
- Animasi terukur (terminal): 0 @keyframes di CSS; transisi transform var(--duration) var(--ease) dengan --duration 0.5s/1s dan --ease = cubic-bezier(0.075,0.82,0.165,1); all 0.5s var(--ease-out-circ); transform 350ms var(--ease-out-cubic) cubic-bezier(0.215,0.61,0.355,1); opacity var(--duration) var(--ease-out-cubic).
- Tidak ada elemen loader di HTML mentah.
- Gerakan teramati (browser): TIDAK ADA gerakan — pita gradien tampak statis sebelum dan sesudah percobaan scroll; durasi tidak diukur di browser.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: a geometric display sans, a neutral grotesk.
- Warna: latar putih #fff; teks hitam #000; warna garis gradien #4C78A8, #70B2FF, #7bdcb5, #8e6cff, #DE3333, #F9BF03.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS (0 aturan).
- Breakpoint: min-width 768px.

## §7 Animasi — ringkasan
- Keyframes: TIDAK ADA (0 @keyframes di CSS).
- Transisi: transform var(--duration) var(--ease) (3×); all 0.5s var(--ease-out-circ); transform 350ms var(--ease-out-cubic); transform 0.5s var(--ease-out-circ); opacity var(--duration) var(--ease-out-cubic).
- Variabel: --duration 0.5s/1s; --ease = var(--ease-out-circ) = cubic-bezier(0.075,0.82,0.165,1); --ease-out-cubic = cubic-bezier(0.215,0.61,0.355,1).
- Loader: TIDAK ADA di HTML mentah.
- Header: TIDAK ADA position:fixed di CSS (0 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi transform var(--duration) var(--ease) | 0,5 detik / 1 detik | cubic-bezier(0.075, 0.82, 0.165, 1) | Terverifikasi |
| 2 | Transisi all 0.5s var(--ease-out-circ) | 0,5 detik | cubic-bezier(0.075, 0.82, 0.165, 1) | Terverifikasi |
| 3 | Transisi transform 350ms var(--ease-out-cubic) | 0,35 detik | cubic-bezier(0.215, 0.61, 0.355, 1) | Terverifikasi |
| 4 | Transisi opacity var(--duration) var(--ease-out-cubic) | 0,5 detik / 1 detik | cubic-bezier(0.215, 0.61, 0.355, 1) | Terverifikasi |
| 5 | 0 @keyframes di CSS | 0 @keyframes di CSS | 0 @keyframes di CSS | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | 0 `<img>` di HTML mentah | Terverifikasi |
| 10 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 0 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada bagian testimoni dan tidak ada nama pemberi testimoni yang terlihat.

## §11 Harga
- TIDAK ADA harga yang teramati — portofolio seniman, bukan toko; tidak ada produk, harga, tombol "buy", atau tabel harga.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 6.251 byte; H1 ×0; H2 ×0; H3 ×0 — cocok dengan listing browser (0 heading); 0 `<video>`; 0 `<iframe>`; 0 `<img>`; title mentah "Meridian Studio Press" (cocok dengan tab title browser).
- **Tab title:** homepage "Meridian Studio Press"; /pricing, /blog, /careers "Null! — Meridian Studio Press"; /about "About — Meridian Studio Press"; /contact "Contact — Meridian Studio Press".
- **Redirect:** /about dan /contact redirect dengan trailing slash ditambahkan.
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
